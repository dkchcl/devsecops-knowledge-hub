import { parseTopic, flatten } from './content.js'
const files = import.meta.glob('../content/*.md', { query: '?raw', import: 'default', eager: true })
const order = ['terraform','azure','azure-devops','docker','kubernetes','git','monitoring','linux','python','devsecops','projects','behavioral','finops']
export const topics = Object.entries(files).map(([path, raw]) => parseTopic(raw, path.split('/').pop().replace(/\.md$/, '')))
  .sort((a,b) => (order.indexOf(a.id) < 0 ? 999 : order.indexOf(a.id)) - (order.indexOf(b.id) < 0 ? 999 : order.indexOf(b.id)) || a.title.localeCompare(b.title))
export const questions = flatten(topics)
