/* eslint-disable @typescript-eslint/no-require-imports -- Match the repository's Node test harness for TypeScript modules. */
const { test } = require('node:test')
const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const Module = require('node:module')
const ts = require('typescript')

function loadTs(file, dependencies = {}) {
  const filename = path.resolve(file)
  const compiled = ts.transpileModule(fs.readFileSync(filename, 'utf8'), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
  }).outputText
  const loaded = new Module(filename, module)
  loaded.paths = module.paths
  const originalRequire = loaded.require.bind(loaded)
  loaded.require = name => dependencies[name] || originalRequire(name)
  loaded._compile(compiled, filename)
  return loaded.exports
}

const slots = loadTs('data/publications.ts')
function loader(client) {
  return loadTs('lib/publications.ts', {
    '@/data/publications': slots,
    '@/sanity/lib/client': { getSanityClient: () => client },
    '@/sanity/lib/queries': { REPORTS_QUERY: 'reports' },
  }).getPublicationGroups
}

test('matches published files and covers without changing the approved years or quarter order', async () => {
  const reports = [
    { _id: 'q4', title: 'Quarter four', year: 2026, reportType: 'insider', quarter: 4, fileUrl: 'q4.pdf' },
    { _id: 'annual', title: 'Annual progress', year: 2026, reportType: 'annual', coverUrl: 'cover.png', fileUrl: 'annual.pdf' },
    { _id: 'q1', title: 'Quarter one', year: 2026, reportType: 'insider', quarter: 1, fileUrl: 'q1.pdf' },
    { _id: 'old', title: 'Old report', year: 2023, reportType: 'annual', fileUrl: 'old.pdf' },
  ]
  const { groups, unavailable } = await loader({ fetch: async () => reports })()
  assert.equal(unavailable, false)
  assert.deepEqual(groups[0].reports.map(report => report.year), [2026, 2025, 2024])
  assert.deepEqual(groups[1].reports.map(report => report.quarter), ['Q1', 'Q2', 'Q3', 'Q4'])
  assert.equal(groups[0].reports[0].fileUrl, 'annual.pdf')
  assert.equal(groups[0].reports[0].coverUrl, 'cover.png')
  assert.equal(groups[1].reports[0].fileUrl, 'q1.pdf')
  assert.equal(groups[1].reports[3].fileUrl, 'q4.pdf')
  assert.equal(groups[1].reports[1].fileUrl, undefined)
})

test('supports legacy annual reports and chooses the first document in query order for duplicates', async () => {
  const reports = [
    { _id: 'new', title: 'Latest', year: 2025, fileUrl: 'latest.pdf' },
    { _id: 'old', title: 'Older', year: 2025, fileUrl: 'older.pdf' },
    { _id: 'invalid-quarter', title: 'Invalid', year: 2026, reportType: 'insider', quarter: 5, fileUrl: 'invalid.pdf' },
  ]
  const { groups } = await loader({ fetch: async () => reports })()
  assert.equal(groups[0].reports[1].fileUrl, 'latest.pdf')
  assert.ok(groups[1].reports.every(report => report.fileUrl === undefined))
})

test('an empty CMS keeps planned slots without pretending downloads exist', async () => {
  const { groups, unavailable } = await loader({ fetch: async () => [] })()
  assert.equal(unavailable, false)
  assert.equal(groups.flatMap(group => group.reports).length, 7)
  assert.ok(groups.flatMap(group => group.reports).every(report => !report.fileUrl))
})

test('a missing configuration or failed connection returns an explicit unavailable state', async () => {
  for (const client of [null, { fetch: async () => { throw new Error('Network unavailable') } }]) {
    const result = await loader(client)()
    assert.equal(result.unavailable, true)
    assert.deepEqual(result.groups, slots.publicationGroups)
  }
})
