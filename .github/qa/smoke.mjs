import assert from 'node:assert/strict'
import {chromium} from 'playwright-core'
import {spawn} from 'node:child_process'
import {readFile, mkdtemp, rm} from 'node:fs/promises'
import {gunzipSync} from 'node:zlib'
import {join, resolve} from 'node:path'
import {tmpdir} from 'node:os'
import {once} from 'node:events'

const root=resolve(process.argv[2])
const port=process.env.CITYLAB_PORT || '43793'
const base='http://127.0.0.1:'+port
const env={...process.env,CITYLAB_PORT:port}
const delay=ms=>new Promise(resolve=>setTimeout(resolve,ms))
const ready=async()=>{try{return (await (await fetch(base+'/__citylab/status',{signal:AbortSignal.timeout(800)})).text())==='citylab-offline-v1'}catch{return false}}
const windows=process.platform==='win32'
function launch() {
  if(windows)return spawn(process.env.ComSpec,['/d','/c','call','Start CityLab.cmd'],{cwd:root,env,stdio:'ignore',windowsHide:true})
  return spawn(join(root,'Start CityLab.command'),['--no-open'],{cwd:tmpdir(),env,stdio:['ignore','inherit','inherit']})
}
assert.equal(await ready(),false,'test port already in use')
const app=launch()
const scratch=await mkdtemp(join(tmpdir(),'citylab-save-transfer-'))
let browser
try{
  for(let i=0;i<75 && !(await ready());i++)await delay(200)
  assert(await ready(),'game server did not become ready')
  const other=launch()
  const [code]=await once(other,'exit')
  assert.equal(code,0,'second launch should reuse the first server')
  console.log('PASS server startup and duplicate launch')
  browser=await chromium.launch({channel:windows?'msedge':'chrome',headless:true,args:['--use-angle=swiftshader','--enable-unsafe-swiftshader']})
  const context=await browser.newContext({viewport:{width:1100,height:720},deviceScaleFactor:0.65,acceptDownloads:true})
  // Exercise the energy preset on virtualized GPU runners.
  await context.addInitScript(()=>localStorage.setItem('citylab-prefs',JSON.stringify({
    quality:'eco',shadows:false,reflections:false,vehicles:false,pedestrians:false,ao:false,
  })))
  const errors=[],external=[]
  await context.route('**/*',route=>{const u=new URL(route.request().url());if(/^https?:$/.test(u.protocol)&&u.origin!==base){external.push(u.origin);return route.abort()}return route.continue()})
  const p=await context.newPage()
  p.setDefaultTimeout(90000)
  p.on('pageerror',e=>errors.push(e.message))
  p.on('response',r=>{if(r.status()>=400)errors.push(r.status()+' '+r.url())})
  async function activate(control) {
    await control.and(p.locator(':enabled')).waitFor({state:'visible'})
    await control.press('Enter')
  }
  const btn=name=>p.getByRole('button',{name,exact:true})
  await p.goto(base);await activate(p.getByRole('button',{name:/新建城市/}))
  await activate(p.locator('.mapchoice button').filter({hasText:'杭州'}))
  await p.getByLabel('城市名称').fill('杭州离线测试')
  await activate(btn('开始规划'))
  await p.getByRole('region',{name:'城市开局简报'}).waitFor()
  await activate(btn('跳过开局简报'))
  const canvas=p.locator('.viewport canvas')
  assert(await canvas.isVisible())
  assert(await canvas.evaluate(el=>{const gl=el.getContext('webgl2');return Boolean(gl && !gl.isContextLost())}),'WebGL 2 context missing')
  console.log('PASS new Hangzhou city and planner on WebGL canvas')
  await activate(btn('返回主菜单'))
  await activate(btn('存档管理'))
  const exported=p.waitForEvent('download')
  await activate(p.locator('.saverow').filter({hasText:'杭州离线测试'}).getByTitle('导出存档'))
  const file=join(scratch,'shared.citylab')
  await (await exported).saveAs(file)
  assert.equal(JSON.parse(gunzipSync(await readFile(file))).world.name,'杭州离线测试')
  const input=p.locator('input[type=file]')
  await input.setInputFiles(join(root,'dist','plans','baseline.citylab'))
  await p.locator('.worldtag').getByText('江湾 · 基准方案',{exact:true}).waitFor()
  await activate(btn('返回主菜单'))
  await activate(btn('存档管理'))
  await p.locator('input[type=file]').setInputFiles(file)
  await p.locator('.worldtag').getByText('杭州离线测试',{exact:true}).waitFor()
  console.log('PASS Hangzhou, planner, exported and re-imported saves')
  await activate(btn('返回主菜单'))
  await activate(btn('退出游戏'))
  await activate(btn('保存并退出'))
  await p.getByText('城市已保存，可以关闭此标签页。').waitFor()
  assert.deepEqual(errors,[]);assert.deepEqual(external,[])
  await browser.close();browser=null
  // Windows also opens the system default browser. A second real tab has its own heartbeat.
  if(!windows){
    for(let i=0;i<70 && await ready();i++)await delay(1000)
    assert.equal(await ready(),false,'server did not exit after closing the last tab')
    if(app.exitCode===null)await once(app,'exit',{signal:AbortSignal.timeout(7000)})
    assert.equal(app.exitCode,0,'Mac launcher did not exit cleanly')
    console.log('PASS auto-shutdown after the final player left')
  }
  console.log('PASS browser exit, no external or failed requests')
}finally{
  await browser?.close()
  if(windows)spawn('taskkill.exe',['/pid',String(app.pid),'/T','/F'],{stdio:'ignore'})
  else if(app.exitCode===null)app.kill()
  await rm(scratch,{recursive:true,force:true})
}
