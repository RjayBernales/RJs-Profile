import { DatabaseSync, backup } from 'node:sqlite'
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'

process.umask(0o077)
const [command = 'export', file] = process.argv.slice(2)
const home = resolve(process.env.PORTFOLIO_HOME || '.private')
mkdirSync(home, { recursive: true })
const db = new DatabaseSync(home + '/portfolio.sqlite')
const groups = ['projects', 'skills', 'achievements', 'certifications']
const read = (path) => JSON.parse(readFileSync(path, 'utf8'))
db.exec(`CREATE TABLE IF NOT EXISTS entries (
  collection TEXT NOT NULL, id TEXT NOT NULL, position INTEGER NOT NULL,
  published INTEGER NOT NULL, payload TEXT NOT NULL CHECK(json_valid(payload)),
  PRIMARY KEY(collection,id))`)

function validate(data) {
  for (const group of groups) {
    if (!Array.isArray(data[group])) throw Error('Missing ' + group)
    for (const item of data[group]) {
      const required = {
        projects: ['title', 'summary', 'updated', 'status'],
        skills: ['category'],
        achievements: ['title', 'detail'],
        certifications: ['title', 'issuer', 'issued', 'url'],
      }[group]
      for (const key of ['id', ...required])
        if (typeof item[key] !== 'string' || !item[key].trim())
          throw Error(group + ' requires ' + key)
      if ('published' in item && typeof item.published !== 'boolean')
        throw Error('Invalid publication state')
      for (const key of ['url', 'source', 'live'])
        if (item[key] && new URL(item[key]).protocol !== 'https:')
          throw Error('HTTPS required')
      for (const key of ['video', 'image'])
        if (
          item[key] &&
          (!/^\/[\w.-]+\.(webp|png|jpg|mp4)$/.test(item[key]) ||
            !existsSync('public' + item[key]))
        )
          throw Error('Invalid local media ' + item[key])
      if (
        group === 'projects' &&
        (!['Released', 'Archived', 'In progress', 'Submitted'].includes(item.status) ||
          !Number.isFinite(Date.parse(item.updated)))
      )
        throw Error('Invalid project status or date')
      if (group === 'skills' || group === 'projects') {
        const list = group === 'skills' ? item.names : item.tags
        if (!Array.isArray(list) || list.some((s) => typeof s !== 'string'))
          throw Error('Invalid skill list')
      }
    }
  }
  if (
    data.projects.filter((p) => p.featured && p.published !== false).length !==
    1
  )
    throw Error('Choose one published featured project')
}
function replace(data) {
  validate(data)
  db.exec('BEGIN IMMEDIATE')
  try {
    db.exec('DELETE FROM entries')
    const put = db.prepare('INSERT INTO entries VALUES(?,?,?,?,?)')
    for (const group of groups)
      data[group].forEach((item, i) =>
        put.run(
          group,
          item.id,
          i,
          Number(item.published !== false),
          JSON.stringify(item),
        ),
      )
    db.exec('COMMIT')
  } catch (e) {
    db.exec('ROLLBACK')
    throw e
  }
}
const fields = {
  projects:
    'id title summary tags status updated source live image video featured role problem decision result next',
  skills: 'id category names',
  achievements: 'id title detail url',
  certifications: 'id title issuer issued expires url',
}
function snapshot(publish) {
  const data = {}
  for (const group of groups) {
    data[group] = db
      .prepare(
        'SELECT payload FROM entries WHERE collection=? AND published>=? ORDER BY position',
      )
      .all(group, Number(publish))
      .map((row) => {
        const item = JSON.parse(row.payload)
        return publish
          ? Object.fromEntries(
              fields[group].split(' ').map((key) => [key, item[key] ?? '']),
            )
          : item
      })
  }
  return data
}
const save = async () => {
  const target =
    home + '/backup-' + Date.now() + '-' + process.hrtime.bigint() + '.sqlite'
  await backup(db, target)
  console.log('Snapshot saved', target)
}
if (!db.prepare('SELECT 1 FROM entries LIMIT 1').get())
  replace(read('content/portfolio.json'))
if (command === 'edit') {
  writeFileSync(home + '/edit.json', JSON.stringify(snapshot(false), null, 2), {
    flag: 'wx',
  })
  console.log('Edit ' + home + '/edit.json then run npm run content -- import')
} else if (command === 'import') {
  const data = read(file || home + '/edit.json')
  await save()
  replace(data)
  await save()
} else if (command === 'backup') await save()
else if (command !== 'export') throw Error('Use edit, import, backup or export')
const data = snapshot(true)
validate(data)
mkdirSync('src/generated', { recursive: true })
writeFileSync('src/generated/portfolio.json', JSON.stringify(data, null, 2))
console.log(groups.map((group) => data[group].length + ' ' + group).join(', '))
db.close()
