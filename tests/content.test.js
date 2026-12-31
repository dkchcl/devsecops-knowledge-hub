import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, readdirSync } from 'node:fs'
import { parseTopic, flatten, searchQuestions, progress } from '../src/content.js'
test('fenced headings remain in answers, duplicate headings have unique IDs', () => {
  const topic = parseTopic('# Test\nDescription\n## Group\n### Question\n```bash\n### not a heading\n```\n### Question\nAnswer', 'test')
  assert.equal(topic.description, 'Description')
  assert.equal(topic.groups[0].questions.length, 2)
  assert.match(topic.groups[0].questions[0].body, /not a heading/)
  assert.notEqual(topic.groups[0].questions[0].id, topic.groups[0].questions[1].id)
})
test('every supplied topic contains usable questions with unique IDs', () => {
  const topics = readdirSync('content').filter(f => f.endsWith('.md')).map(f => parseTopic(readFileSync('content/' + f, 'utf8'), f.slice(0,-3)))
  assert.ok(topics.length >= 10)
  const qs = flatten(topics)
  assert.ok(qs.length >= 40)
  assert.equal(new Set(qs.map(q=>q.id)).size, qs.length)
  assert.ok(qs.every(q => q.body.length > 0))
  assert.ok(searchQuestions(qs, 'terraform state').length > 0)
  assert.deepEqual(progress(qs.slice(0,2), [qs[0].id], [qs[1].id]), {total:2,seen:1,saved:1,percent:50,savedPercent:50})
})

test('documentation supports category prose and nested headings', () => {
  const t = parseTopic('# Tool\n## Installation\nInstall the CLI first.\n#### Verify\nRun version.\n## Components\nArchitecture overview.\n### Agent\nAn agent executes jobs.\n#### Example\nCommand example.', 'tool')
  assert.equal(t.groups[0].questions.length,1)
  assert.match(t.groups[0].questions[0].body,/#### Verify/)
  assert.equal(t.groups[1].questions[0].title,'Overview')
  assert.equal(t.groups[1].questions[1].title,'Agent')
  assert.match(t.groups[1].questions[1].body,/#### Example/)
})

test('the documentation includes every original question and migration target', async () => {
  const {legacyTopicIds,migrateSavedIds} = await import('../src/legacy-ids.js')
  const docs = readdirSync('content').filter(f=>f.endsWith('.md')).map(f=>parseTopic(readFileSync('content/'+f,'utf8'),f.slice(0,-3)))
  const items = flatten(docs)
  assert.equal(docs.length,13)
  assert.ok(items.length >= 249)
  assert.ok(docs.every(t=>t.groups.some(g=>g.title==='Interview Questions')))
  assert.equal(Object.keys(legacyTopicIds).length,58)
  const ids = new Set(items.map(q=>q.id))
  assert.ok(Object.values(legacyTopicIds).every(id=>ids.has(id)))
  const [before,after] = Object.entries(legacyTopicIds)[0]
  assert.deepEqual(migrateSavedIds([before,after,'custom/user/topic']),[after,'custom/user/topic'])
  const terraform = docs.find(t=>t.id==='terraform')
  for(const category of ['Introduction','Architecture','Installation','Blocks','Arguments','Variables','Modules','Functions','State Management','Commands','Security','Best Practices','Practical Examples','Production Scenarios','Interview Questions']){
    assert.ok(terraform.groups.find(g=>g.title===category),category)
  }
  assert.ok(items.some(q=>q.topicId==='azure-devops'&&q.groupTitle==='Azure Pipelines - Components'&&q.title==='Stages'))
})

test('Overview omits global stats while topic pages retain stats', () => {
  const app = readFileSync('src/App.jsx','utf8')
  assert.ok(!app.includes('<Stats qs={questions}'))
  assert.ok(app.includes('<Stats qs={allQuestions}'))
})
