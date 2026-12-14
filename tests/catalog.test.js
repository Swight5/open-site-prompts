const test = require('node:test')
const assert = require('node:assert/strict')
const { readFileSync, readdirSync } = require('node:fs')
const path = require('node:path')
const { spawnSync } = require('node:child_process')
const { root, catalog, filename, categories, slug } = require('../src/catalog')
const { renderApp, markdown } = require('../src/build')
const compose = require('../src/prompt')
const read = file => readFileSync(path.join(root, file), 'utf8')
const run = (...args) => spawnSync(process.execPath, ['src/cli.js', ...args], {cwd:root,encoding:'utf8'})
const sizes = {
  '3D':55, 'Agency':68, 'AI Product':55, 'Finance':35, 'Food & Drink':24,
  'Health & Wellness':22, 'Hotel & Travel':25, 'Industry':16, 'Portfolio':45,
  'Product':70, 'Real Estate':17, 'SaaS':105
}
const posters = [40,57,69,74,98,101,104,117,146,151,153,156,208,254,267,298,360,389,410,437]

test('all public listings in this edition map to one brief each', () => {
  assert.deepEqual(catalog.map(e => e.id), Array.from({length:537}, (_, i) => i+1))
  assert.deepEqual(catalog.map(e => Number(e.referenceId)).sort((a,b)=>a-b), catalog.map(e=>e.id-1))
  assert.deepEqual(Object.fromEntries(categories.map(c => [c, catalog.filter(e => e.category===c).length])), sizes)
  for (const k of ['name','referenceId','brand','purpose','scene','behavior']) {
    assert.equal(new Set(catalog.map(e=>e[k])).size, catalog.length, k)
  }
  assert.equal(new Set(catalog.map(filename)).size, catalog.length)
})

test('references, visual direction, palette, phone layouts and evidence labels', () => {
  assert.deepEqual(catalog.filter(e => e.evidence==='poster').map(e=>e.id), posters)
  assert.equal(catalog.filter(e => e.evidence==='video').length, 517)
  for (const e of catalog) {
    assert.equal(e.source, 'https://recordmee.com/sections/' + (e.category==='Product'?'Product':slug(e.category)))
    assert.ok(e.scene.length >= 180 && e.behavior.length >= 90 && e.craft.length >= 100, e.name)
    assert.match(e.behavior, /mob|phone|narrow|small|touch|compact|stack/i, e.name)
    assert.ok(['dark','light'].includes(e.tone))
    assert.equal(e.palette.length,5)
    assert.equal(new Set(e.palette).size,5)
    for (const hex of e.palette) assert.match(hex, /^#[A-F0-9]{6}$/)
  }
})

test('every prompt supports close, remix and guided use, including explicit overrides', () => {
  const custom = {
    brand:'Citrine House', purpose:'a workshop for printmakers', palette:'cobalt with parchment',
    action:'Reserve a press', audience:'local artists', stack:'Build in my project.', notes:'Use my supplied print.'
  }
  for (const e of catalog) {
    const close = compose(e)
    const ask = compose(e, {mode:'ask'})
    const remix = compose(e, {...custom, mode:'remix'})
    for (const part of [e.brand,e.purpose,e.scene,e.behavior,e.craft,e.palette.join(' '),'Build immediately.','index.html','320×568']) {
      assert.ok(close.includes(part),e.name)
    }
    assert.match(ask,/Wait for my response/)
    assert.doesNotMatch(ask,/Build immediately/)
    assert.match(remix,/Invent a new visual subject/)
    for(const v of Object.values(custom)) assert.ok(remix.includes(v),e.name)
    assert.ok(!remix.includes(e.palette.join(' ')))
    assert.doesNotMatch(remix,/index\.html/)
    assert.equal(compose(e, {brand:'   ',mode:'close'}),close)
  }
  assert.throws(()=>compose(catalog[0],{mode:'typo'}), /Choose/)
})

test('each checked-in prompt agrees with the engine, its category and the index', () => {
  const index = read('CATALOG.md')
  for(const cat of categories) {
    const directory = 'prompts/'+slug(cat)
    const items = catalog.filter(e=>e.category===cat)
    const links = read(directory+'/README.md')
    const files = readdirSync(path.join(root,directory)).filter(s=>s.endsWith('.md') && s!=='README.md')
    assert.equal(files.length, items.length)
    for(const e of items) {
      const file = filename(e)
      const body = read(file)
      assert.equal(body, markdown(e))
      assert.ok(body.includes(compose(e)))
      assert.ok(index.includes(']('+file+')') && links.includes(']('+path.basename(file)+')'), file)
    }
  }
})

test('offline editor embeds the exact catalog and the three self-contained examples', () => {
  const file = read('index.html')
  assert.equal(file,renderApp())
  const embedded = id => JSON.parse(file.split('<script id="'+id+'" type="application/json">')[1].split('</script>')[0])
  assert.deepEqual(embedded('data'),catalog)
  const examples = ['ionwake','dewline','scorchline'].map(name=>read('examples/'+name+'.html'))
  assert.deepEqual(embedded('examples'),examples)
  for (const html of [file,...examples]) {
    assert.doesNotMatch(html, /<(?:script|img|iframe|video)\b[^>]*\bsrc=["']https?:|@import\s|url\(["']?https?:/i)
  }
})

test('command line supports search, exact selection, customization and meaningful errors', () => {
  const item = catalog.find(e=>e.id===8)
  const name = run(item.name)
  assert.equal(name.status,0)
  assert.equal(name.stdout,compose(item)+'\n')
  assert.equal(run('--list').stdout.trim().split('\n').length,catalog.length)
  assert.match(run('--list','Lumora').stdout,/008\t3D\tLumora/)
  assert.equal(run('008','--mode','remix','--brand','Orbit').stdout,compose(item,{mode:'remix',brand:'Orbit'})+'\n')
  assert.equal(run('8','--mode','ask').stdout,compose(item,{mode:'ask'})+'\n')
  assert.equal(run('unknown-key').status,1)
  assert.equal(run('008','--mode','bad').status,1)
})

test('each showcased prompt links to its own playable site, source and offline file', () => {
  const home = read('README.md')
  for (const [id,name] of [[8,'ionwake'],[19,'dewline'],[214,'scorchline']]) {
    const item = catalog.find(e=>e.id===id)
    const page = read(filename(item))
    for (const content of [home,page]) {
      assert.ok(content.includes('https://swight5.github.io/open-site-prompts/examples/'+name+'.html'))
      assert.ok(content.includes('/releases/download/v1.0.0/'+name+'.html'))
      assert.ok(content.includes('docs/'+name+'.jpg'))
    }
    assert.ok(page.includes('../../examples/'+name+'.html'))
    assert.ok(home.includes(filename(item)))
  }
  assert.ok(home.includes('/docs/demo.mp4'))
  assert.equal(readFileSync(path.join(root,'docs/demo.mp4')).toString('ascii',4,8),'ftyp')
})
