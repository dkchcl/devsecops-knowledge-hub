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
