import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import { createReadStream } from 'node:fs'
import { appendFile, mkdir } from 'node:fs/promises'
import { join } from 'node:path'
import { pathToFileURL } from 'node:url'

export function checksumFor(manifest, filename) {
  const matches = []
  for (const line of manifest.split(/\r?\n/)) {
    const entry = /^([a-f\d]{64})\s+\*?(.+)$/i.exec(line.trim())
    if (entry && entry[2] === filename) matches.push(entry[1].toLowerCase())
  }
  assert.equal(matches.length, 1, `Expected one SHA256SUMS.txt entry for ${filename}`)
  return matches[0]
}

async function download(platform) {
  const { TAG: tag, GITHUB_REPOSITORY: repository, RUNNER_TEMP: temp, GITHUB_ENV: envFile } = process.env
  assert.match(tag, /^v\d+\.\d+\.\d+$/)
  assert(['macOS-arm64', 'macOS-x64', 'Windows-x64'].includes(platform))
  const windows = platform.startsWith('Windows')
  const architecture = platform.split('-')[1]
  assert.equal(process.platform, windows ? 'win32' : 'darwin')
  assert.equal(process.arch, architecture)
  if (!windows) {
    assert.equal(execFileSync('uname', ['-m'], { encoding: 'utf8' }).trim(), architecture === 'arm64' ? 'arm64' : 'x86_64')
  }
  const basename = 'CityLab-' + tag.slice(1) + '-' + platform
  const filename = basename + '.zip'
  const zip = join(temp, filename)
  const dest = join(temp, 'CityLab 玩家 (QA)')
  const root = join(dest, basename)
  const base = 'https://github.com/' + repository + '/releases/download/' + tag + '/'
  const curl = windows ? 'curl.exe' : '/usr/bin/curl'
  const flags = ['--fail', '--location', '--silent', '--show-error', '--retry', '3']
  const manifest = execFileSync(curl, [...flags, base + 'SHA256SUMS.txt'], { encoding: 'utf8' })
  const expected = checksumFor(manifest, filename)
  execFileSync(curl, [...flags, '--output', zip, base + filename], { stdio: 'inherit' })
  const hash = createHash('sha256')
  for await (const bytes of createReadStream(zip)) hash.update(bytes)
  assert.equal(hash.digest('hex'), expected, 'Release checksum mismatch for ' + filename)
  await mkdir(dest, { recursive: true })
  if (windows) {
    execFileSync('pwsh', ['-NoProfile', '-Command', 'Expand-Archive -ErrorAction Stop -LiteralPath $env:CITYLAB_ZIP -DestinationPath $env:CITYLAB_DEST'], {
      env: { ...process.env, CITYLAB_ZIP: zip, CITYLAB_DEST: dest }, stdio: 'inherit',
    })
  } else {
    execFileSync('/usr/bin/ditto', ['-x', '-k', zip, dest], { stdio: 'inherit' })
  }
  const runtime = windows ? join(root, 'runtime', 'node.exe') : join(root, 'runtime', 'node', 'bin', 'node')
  const result = execFileSync(runtime, ['-p', 'process.platform + "/" + process.arch'], { encoding: 'utf8' }).trim()
  assert.equal(result, process.platform + '/' + architecture)
  console.log('PASS public download, SHA-256 and bundled ' + result + ' runtime')
  await appendFile(envFile, 'CITYLAB_GAME_ROOT=' + root + '\n')
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  await download(process.argv[2])
}
