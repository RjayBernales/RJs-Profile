import { test } from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import {
  mkdtempSync,
  readFileSync,
  writeFileSync,
  readdirSync,
  copyFileSync,
  symlinkSync,
  mkdirSync,
} from 'node:fs'
import { tmpdir } from 'node:os'
import { resolve } from 'node:path'
test('local snapshots, draft filtering, validation and recovery', () => {
  const cwd = mkdtempSync(tmpdir() + '/portfolio-')
  mkdirSync(cwd + '/src')
  for (const name of ['public', 'content'])
    symlinkSync(resolve(name), cwd + '/' + name)
  function run(...args) {
    execFileSync(process.execPath, [resolve('scripts/content.mjs'), ...args], {
      cwd,
      env: { ...process.env, PORTFOLIO_HOME: cwd + '/db' },
      stdio: 'pipe',
    })
  }
  const snapshot = () =>
    readFileSync(cwd + '/src/generated/portfolio.json', 'utf8')
  run('edit')
  const seed = snapshot()
  const data = JSON.parse(seed)
  const save = () => writeFileSync(cwd + '/db/edit.json', JSON.stringify(data))
  data.projects[1].published = false
  data.projects[0].privateNote = 'hidden'
  data.certifications.push({
    id: 'one',
    title: 'Sample',
    issuer: 'Example',
    issued: '2025',
    url: 'https://example.org',
  })
  save()
  run('import')
  assert(!snapshot().includes('hidden'))
  assert.equal(JSON.parse(snapshot()).projects.length, data.projects.length - 1)
  assert.equal(JSON.parse(snapshot()).certifications.length, 1)
  const before = snapshot()
  data.projects.push(data.projects[2])
  save()
  assert.throws(() => run('import'))
  run('export')
  assert.equal(snapshot(), before)
  data.projects.pop()
  data.projects[0].source = 'javascript:alert(1)'
  save()
  assert.throws(() => run('import'))
  const first = readdirSync(cwd + '/db')
    .filter((n) => n.startsWith('backup-'))
    .sort()[0]
  copyFileSync(cwd + '/db/' + first, cwd + '/db/portfolio.sqlite')
  run('export')
  assert.equal(snapshot(), seed)
})
