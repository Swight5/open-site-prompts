const fs = require('node:fs')
const path = require('node:path')
const root = path.resolve(__dirname, '..')
const catalog = JSON.parse(fs.readFileSync(path.join(root, 'data/catalog.json'), 'utf8'))
const categories = [...new Set(catalog.map(e => e.category))]
const number = n => String(n).padStart(3, '0')
const slug = name => name.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')
const filename = e => `prompts/${slug(e.category)}/${number(e.id)}-${slug(e.name)}.md`
module.exports = { root, catalog, categories, number, slug, filename }
