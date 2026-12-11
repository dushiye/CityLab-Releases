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
  return spawn(process.execPath,['scripts/serve.mjs','--no-open'],{cwd:root,env,stdio:'ignore'})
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
  browser=await chromium.launch({channel:windows?'msedge':'chrome',headless:true,args:windows?['--use-angle=swiftshader','--enable-unsafe-swiftshader']:['--use-angle=metal']})
  const context=await browser.newContext({viewport:{width:1365,height:820},acceptDownloads:true})
  const errors=[],external=[]
  await context.route('**/*',route=>{const u=new URL(route.request().url());if(/^https?:$/.test(u.protocol)&&u.origin!==base){external.push(u.origin);return route.abort()}return route.continue()})
  const p=await context.newPage()
  p.setDefaultTimeout(45000)
  p.on('pageerror',e=>errors.push(e.message))
  p.on('response',r=>{if(r.status()>=400)errors.push(r.status()+' '+r.url())})
  const btn=name=>p.getByRole('button',{name,exact:true})
  await p.goto(base);await p.getByRole('button',{name:/新建城市/}).click()
  await p.locator('.mapchoice button').filter({hasText:'杭州'}).click()
  await p.getByLabel('城市名称').fill('杭州离线测试')
  await btn('开始规划').click()
  await p.getByRole('region',{name:'城市开局简报'}).waitFor()
  await btn('跳过开局简报').click()
  assert(await p.locator('.viewport canvas').isVisible())
  await btn('返回主菜单').click()
  await btn('存档管理').click()
  const exported=p.waitForEvent('download')
  await p.locator('.saverow').filter({hasText:'杭州离线测试'}).getByTitle('导出存档').click()
  const file=join(scratch,'shared.citylab')
  await (await exported).saveAs(file)
  assert.equal(JSON.parse(gunzipSync(await readFile(file))).world.name,'杭州离线测试')
  const input=p.locator('input[type=file]')
  await input.setInputFiles(join(root,'dist','plans','baseline.citylab'))
  await p.locator('.worldtag').getByText('江湾 · 基准方案',{exact:true}).waitFor()
  await btn('返回主菜单').click()
  await btn('存档管理').click()
  await p.locator('input[type=file]').setInputFiles(file)
  await p.locator('.worldtag').getByText('杭州离线测试',{exact:true}).waitFor()
  console.log('PASS Hangzhou, planner, exported and re-imported saves')
  await btn('返回主菜单').click()
  await btn('退出游戏').click()
  await btn('保存并退出').click()
  await p.getByText('城市已保存，可以关闭此标签页。').waitFor()
  assert.deepEqual(errors,[]);assert.deepEqual(external,[])
  await browser.close();browser=null
  // Windows also opens the system default browser. A second real tab has its own heartbeat.
  if(!windows){
    for(let i=0;i<70 && await ready();i++)await delay(1000)
    assert.equal(await ready(),false,'server did not exit after closing the last tab')
  }
  console.log('PASS browser exit, no external or failed requests')
}finally{
  await browser?.close()
  if(windows)spawn('taskkill.exe',['/pid',String(app.pid),'/T','/F'],{stdio:'ignore'})
  else if(app.exitCode===null)app.kill()
  await rm(scratch,{recursive:true,force:true})
}
