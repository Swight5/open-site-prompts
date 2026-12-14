const fs = require('node:fs')
const path = require('node:path')
const { root, catalog, categories, number, slug, filename } = require('./catalog')
const compose = require('./prompt')
const read = name => fs.readFileSync(path.join(root, name), 'utf8')
function save(name, text) {
  const file = path.join(root,name)
  fs.mkdirSync(path.dirname(file),{recursive:true})
  fs.writeFileSync(file,text)
}
const escapeScript = s => s.replace(/</g,'\\u003c').replace(/\u2028/g,'\\u2028').replace(/\u2029/g,'\\u2029')
function renderApp() {
  const examples = ['ionwake','dewline','scorchline'].map(name => read('examples/'+name+'.html'))
  return read('src/layout.html')
    .replace('/*STYLES*/', () => read('src/style.css'))
    .replace('/*CATALOG*/', () => escapeScript(JSON.stringify(catalog)))
    .replace('/*EXAMPLES*/', () => escapeScript(JSON.stringify(examples)))
    .replace('/*ENGINE*/', () => read('src/prompt.js'))
    .replace('/*UI*/', () => read('src/library.js'))
}
function markdown(e) {
  const ref = e.evidence === 'poster' ? 'Static poster only' : 'Video frame'
  return `[All prompts](../../CATALOG.md) / [${e.category}](./README.md) / ${number(e.id)}

# ${e.name}

${e.brand} · ${e.purpose}

[Reference gallery](${e.source}) · Listing ${e.referenceId} · ${ref}

## Copy into a new chat

\`\`\`text
${compose(e)}
\`\`\`

## Make it yours

For a guided version, replace the paragraph beginning “Build immediately” with the following.

> Ask me about my brand, audience and primary action before coding. Offer one concrete recommendation for each. Wait for my answer. Keep the layout and interaction pattern, then adapt all visuals, names, data and outcomes to my choices.

For a different stack, replace the first two sentences in BUILD. The [offline editor](../../README.md#use-the-library) can do both for you.

The design direction is an independent interpretation of a public preview. The example brand, behavior and responsive treatment are proposed for this build. [Method and limits](../../docs/method.md)
`
}
function build() {
  const contents = ['# Website prompts', '', '[Open the library](README.md#use-the-library) · [How the prompts were written](docs/method.md)', '',
    categories.map(c => `[${c}](#${slug(c)})`).join(' · '), '']
  for (const cat of categories) {
    const items = catalog.filter(e=>e.category===cat)
    // Explicit anchors also cover category names containing &.
    const group = [`<a id="${slug(cat)}"></a>`, '', `## ${cat}`, '', '| No. | Gallery listing | What you can build |','| --- | --- | --- |']
    const local = [`# ${cat}`, '', '[All categories](../../CATALOG.md)', '', ...group.slice(-2)]
    for (const e of items) {
      const file = filename(e)
      const row = p => `| ${number(e.id)} | [${e.name}](${p}) | ${e.purpose} |`
      group.push(row(file))
      local.push(row(path.basename(file)))
      save(file,markdown(e))
    }
    save(`prompts/${slug(cat)}/README.md`,local.join('\n')+'\n')
    contents.push(...group,'')
  }
  save('CATALOG.md',contents.join('\n'))
  save('index.html', renderApp())
  console.log(`Built ${catalog.length} prompts in ${categories.length} categories and index.html`)
}
if (require.main === module) build()
module.exports = {renderApp,markdown}
