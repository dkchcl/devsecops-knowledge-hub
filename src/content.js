// Each Markdown file represents one topic. Headings inside fences are ignored.
export const slug = value => value.toLowerCase().normalize('NFKD')
  .replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '') || 'item'

export function parseTopic(raw, id) {
  const lines = raw.replace(/^\uFEFF/, '').replace(/\r\n?/g, '\n').split('\n')
  const topic = { id, title: '', description: '', groups: [] }
  let group, question, fence = null
  const used = new Set()
  const unique = (base) => {
    let key = base, i = 2
    while (used.has(key)) key = base + '-' + i++
    used.add(key)
    return key
  }
  const append = line => {
    if (question) question.body += line + '\n'
    else if (group) group.intro += line + '\n'
    else topic.description += line + '\n'
  }
  for (const line of lines) {
    const marker = line.match(/^ {0,3}(`{3,}|~{3,})(.*)$/)
    if (fence) {
      append(line)
      if (marker && marker[1][0] === fence[0] && marker[1].length >= fence.length && !marker[2].trim()) fence = null
      continue
    }
    if (marker) { fence = marker[1]; append(line); continue }
    const heading = line.match(/^(#{1,3})\s+(.+?)\s*#*\s*$/)
    if (!heading) { append(line); continue }
    const [, hashes, title] = heading
    if (hashes.length === 1 && !topic.title) topic.title = title
    else if (hashes.length === 2) {
      group = { id: unique(id + '/' + slug(title)), title, intro: '', questions: [] }
      topic.groups.push(group)
      question = null
    } else if (hashes.length === 3) {
      if (!group) {
        group = { id: unique(id + '/general'), title: 'General', intro: '', questions: [] }
        topic.groups.push(group)
      }
      question = { id: unique(group.id + '/' + slug(title)), title, body: '', topicId: id, groupId: group.id }
      group.questions.push(question)
    } else append(line)
  }
  topic.title ||= id.replace(/-/g, ' ')
  topic.description = topic.description.trim()
  for (const g of topic.groups) {
    const intro = g.intro.trim()
    if (intro) {
      g.questions.unshift({ id: unique(g.id + '/overview'), title: g.questions.length ? 'Overview' : g.title, body: intro, topicId: id, groupId: g.id })
    }
    for (const q of g.questions) q.body = q.body.trim()
  }
  return topic
}

export const flatten = topics => topics.flatMap(t => t.groups.flatMap(g => g.questions.map(q => ({ ...q, topicTitle: t.title, groupTitle: g.title }))))
export function searchQuestions(questions, query) {
  const terms = query.toLowerCase().trim().split(/\s+/).filter(Boolean)
  return questions.filter(q => {
    const haystack = [q.title, q.body, q.topicTitle, q.groupTitle].join(' ').toLowerCase()
    return terms.every(term => haystack.includes(term))
  })
}
export function progress(questions, viewed, bookmarks) {
  const total = questions.length
  const seen = questions.filter(q => viewed.includes(q.id)).length
  const saved = questions.filter(q => bookmarks.includes(q.id)).length
  return { total, seen, saved, percent: total ? Math.round(seen / total * 100) : 0, savedPercent: total ? Math.round(saved / total * 100) : 0 }
}
