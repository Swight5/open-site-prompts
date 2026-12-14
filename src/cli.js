const {catalog, number} = require('./catalog')
const compose = require('./prompt')
const {parseArgs} = require('node:util')
const flags = ['mode','brand','purpose','audience','action','palette','notes','stack']
const {positionals, values} = parseArgs({
  allowPositionals: true,
  options: {
    ...Object.fromEntries(flags.map(k => [k, {type:'string'}])),
    list:{type:'boolean'}, help:{type:'boolean'}
  }
})
const key = positionals.join(' ').toLowerCase()
const matching = catalog.filter(e => [e.name,e.category,e.brand,e.purpose,e.scene].join(' ').toLowerCase().includes(key))
if (values.help || (!key && !values.list)) {
  console.log(`node src/cli.js --list [words]
node src/cli.js 008 [--mode close|remix|ask] [--brand NAME] [--purpose TEXT]
                    [--audience TEXT] [--action TEXT] [--palette TEXT]
                    [--stack TEXT] [--notes TEXT]`)
} else if (values.list) {
  for (const e of matching) console.log([number(e.id), e.category, e.name, e.purpose].join('\t'))
} else {
  const e = catalog.find(e => number(e.id) === key || e.name.toLowerCase() === key && !/^\d+$/.test(key)) ||
    catalog.find(e => String(e.id) === key)
  if (!e) { console.error('No match. Try --list with a search term.'); process.exitCode = 1 }
  else {
    try { console.log(compose(e, values)) }
    catch (err) { console.error(err.message); process.exitCode = 1 }
  }
}
