'use strict'
const $ = id => document.getElementById(id)
const all = JSON.parse($('data').textContent)
const categories = [...new Set(all.map(e => e.category))]
const pad = n => String(n).padStart(3, '0')
const storageKey = 'open-site-prompts.saved.1'
const drafts = new Map()
const narrow = matchMedia('(max-width:925px)')
const form = $('settings')
const hints = {
  close: 'Keep the layout and focal point. Change the details below or use the suggested brief.',
  remix: 'Keep the layout and interaction. Let the chat invent a new theme for your audience.',
  ask: 'Let the chat ask up to three questions before it builds. Leave undecided fields blank.'
}
let saved = new Set(), persistent = true
try {
  saved = new Set(JSON.parse(localStorage.getItem(storageKey) || '[]').filter(id=>all.some(e=>e.id===id)))
} catch { persistent = false }
let current, mode = 'close', matches = all, onlySaved = false, timer
const searchText = new Map(all.map(e=>[e.id, [pad(e.id),e.name,e.category,e.brand,e.purpose,e.scene,e.behavior].join(' ').toLowerCase()]))
$('total').textContent = all.length
$('edition').textContent = all.length + ' designs in ' + categories.length + ' categories'
for (const cat of categories) $('category').add(new Option(cat+' ('+all.filter(e=>e.category===cat).length+')',cat))

function ink(hex) {
  const rgb = hex.slice(1).match(/../g).map(x=>parseInt(x,16)/255)
  const [r,g,b] = rgb.map(v=>v<=.04045?v/12.92:Math.pow((v+.055)/1.055,2.4))
  return .2126*r+.7152*g+.0722*b>.19 ? '#08090d' : '#ffffff'
}
// A print-like geometric study of the selected palette. No gallery images are embedded.
function cover() {
  if (!current) return
  const canvas=$('art'), w=canvas.clientWidth, h=canvas.clientHeight
  if(!w||!h) return
  const dpr=Math.min(2,devicePixelRatio||1)
  canvas.width=w*dpr;canvas.height=h*dpr
  const c=canvas.getContext('2d')
  c.scale(dpr,dpr)
  const {palette:p, id}=current
  const bg = current.tone === 'light' ? p[4] : p[0]
  $('cover').style.setProperty('--tone',bg)
  $('cover').style.setProperty('--paper',ink(bg))
  const x=w*.82,y=h*.48,r=Math.min(w*.265,h*.94)
  const steps=75, theta=(id*0.617)%Math.PI, types=id%4
  const colors = current.tone==='light' ? [p[2],p[0],p[1],p[3],p[0]] : [p[1],p[3],p[4],p[2],p[4]]

  c.translate(x,y)
  const g=c.createLinearGradient(-r,-r*.6,r*.8,r)
  colors.forEach((s,i)=>g.addColorStop(i/4,s))
  c.strokeStyle=g
  for(let i=0;i<steps;i++){
    const t=i/(steps-1)
    c.save()
    c.rotate(theta+(1.1+(id%11)/6)*t)
    c.lineWidth=.6+t*1.55
    c.beginPath()
    if(types===0) c.ellipse(Math.cos(t*3)*r*.13,0,r*(1.03-t*.32),r*(.27+t*.25),0,0,Math.PI*2)
    else if(types===1) c.roundRect(-r*(.8-t*.26),-r*.35,r*(1.6-t*.52),r*.7,r*(.03+t*.28))
    else {
      const lobes=types===2?3:5
      for(let j=0;j<=180;j++){
        const a=2*Math.PI*j/180, k=r*(.57+.26*Math.sin(a*lobes+t*2)+.17*t)
        const x2=k*Math.cos(a), y2=k*Math.sin(a)*(.75+.2*t)
        j?c.lineTo(x2,y2):c.moveTo(x2,y2)
      }
      c.closePath()
    }
    c.stroke()
    c.restore()
  }
}
new ResizeObserver(cover).observe($('cover'))
function status(message,delay=2400){
  clearTimeout(timer)
  $('notice').textContent=message
  $('copyText').querySelector('span').textContent=message==='Prompt copied'?'Copied':'Copy prompt'
  timer=setTimeout(()=>{$('notice').textContent='Ready to copy';$('copyText').querySelector('span').textContent='Copy prompt'},delay)
}
function sync({resetScroll=false}={}){
  const options=Object.fromEntries(new FormData(form))
  options.mode=mode
  drafts.set(current.id,options)
  const value=compose(current,options)
  const el=$('prompt'),old=el.scrollTop
  el.value=value
  el.scrollTop=resetScroll?0:old
  $('words').textContent=value.split(/\s+/).length+' words'
  $('guide').textContent=hints[mode]
  document.querySelectorAll('[data-mode]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.mode===mode)))
  clearTimeout(timer)
  $('copyText').querySelector('span').textContent='Copy prompt'
  $('notice').textContent=mode==='ask'?'Guided chat':'Ready to copy'
}
function openLibrary(open){
  document.body.classList.toggle('open',open)
  $('shade').hidden=!open
  $('workspace').inert=open
  document.querySelector('header').inert=open
  if (open) $('query').focus()
  else if (narrow.matches) $('browse').focus()
}
function show(entry,scroll=true){
  if(!entry)return
  current=entry
  if(narrow.matches && document.body.classList.contains('open'))openLibrary(false)
  $('title').textContent=entry.name
  $('purpose').textContent=entry.purpose.charAt(0).toUpperCase()+entry.purpose.slice(1)
  $('path').textContent=entry.category
  const code=document.createElement('small');code.textContent='№ '+pad(entry.id)
  $('path').append(code)
  $('source').href=entry.source
  $('source').title='Find “'+entry.name+'” under '+entry.category+' on RecordMee'
  $('provenance').textContent=entry.evidence==='poster'?'Based on the static poster. The video was unavailable when this edition was compiled.':''
  document.title=entry.name+' · Open Site Prompts'
  try { history.replaceState(null,'','#'+pad(entry.id)) } catch {}
  const colors=entry.palette.map(hex=>{
    const b=document.createElement('button')
    b.style.background=hex
    b.title='Copy '+hex
    b.setAttribute('aria-label',b.title)
    b.onclick=()=>copyText(hex)
    return b
  })
  $('swatches').replaceChildren(...colors)
  cover()
  const draft=drafts.get(entry.id)||{}
  mode=draft.mode||'close'
  form.reset()
  form.elements.brand.placeholder=entry.brand
  form.elements.purpose.placeholder=entry.purpose
  for(const k of Object.keys(draft))if(form.elements.namedItem(k))form.elements.namedItem(k).value=draft[k]
  sync({resetScroll:true})
  $('results').querySelector('[aria-current]')?.removeAttribute('aria-current')
  const row=$('r'+entry.id)
  if(row){
    row.setAttribute('aria-current','true')
    if(scroll)row.scrollIntoView({block:'nearest'})
  }
  savedState()
  $('workspace').scrollTop=0
}
function savedState(){
  const yes=saved.has(current.id)
  $('star').setAttribute('aria-pressed',String(yes))
  $('star').setAttribute('aria-label',yes?'Remove bookmark':'Save prompt')
  $('star').querySelector('span').textContent=yes?'Saved':'Save'
  $('favorites').setAttribute('aria-pressed',String(onlySaved))
  $('savedCount').textContent=saved.size
}
function filter(change=true){
  const terms=$('query').value.toLowerCase().trim().split(/\s+/).filter(Boolean)
  const cat=$('category').value
  matches=all.filter(e=>(!onlySaved||saved.has(e.id))&&(!cat||e.category===cat)&&terms.every(t=>searchText.get(e.id).includes(t)))
  $('clear').hidden=!(terms.length||cat||onlySaved)
  $('matches').textContent=matches.length+(matches.length===1?' prompt':' prompts')
  $('random').disabled=matches.length<2
  const view=document.createDocumentFragment()
  for(const e of matches){
    const item=document.createElement('button'), tile=document.createElement('span'), desc=document.createElement('span')
    const title=document.createElement('strong'), tag=document.createElement('small')
    tile.className='tile'
    const p=e.palette
    tile.style.background='linear-gradient(120deg,'+p[0]+','+p[2]+')'
    tile.style.setProperty('--a',p[1]);tile.style.setProperty('--b',p[4]);tile.style.setProperty('--c',p[3])
    tile.style.setProperty('--r',(e.id*29%180)+'deg')
    title.textContent=e.name
    tag.textContent=e.category+' · '+pad(e.id)
    desc.append(title,tag)
    item.append(tile,desc)
    item.id='r'+e.id
    item.onclick=()=>show(e,false)
    if(saved.has(e.id))item.append($('favorites').querySelector('svg').cloneNode(true))
    if(e.id===current?.id)item.setAttribute('aria-current','true')
    view.append(item)
  }
  if(!matches.length){
    const empty=document.createElement('p')
    empty.className='empty'
    empty.textContent=onlySaved&&!saved.size?'Select Save on any prompt to keep it here.':'No matches. Try a shorter phrase or clear the filters.'
    view.append(empty)
  }
  $('results').replaceChildren(view)
  if(change){
    $('results').scrollTop=0
    if(matches.length&&!matches.includes(current)&&!narrow.matches)show(matches[0],false)
  }
}
async function copyText(text){
  const full=text===$('prompt').value
  const done=full?'Prompt copied':text+' copied'
  try { await navigator.clipboard.writeText(text);status(done);return } catch {}
  const el=full?$('prompt'):document.createElement('textarea')
  if(!full){el.value=text;el.style.position='fixed';el.style.top='0';document.body.append(el)}
  el.focus();el.select()
  let ok=false
  try{ ok=document.execCommand('copy') }catch{}
  if(!full)el.remove()
  status(ok?done:full?'Selected. Press Ctrl+C or ⌘C.':text,5000)
}
$('copyText').onclick=()=>copyText($('prompt').value)
$('export').onclick=()=>{
  const a=document.createElement('a')
  const url=URL.createObjectURL(new Blob([$('prompt').value+'\n'],{type:'text/plain;charset=utf-8'}))
  a.href=url;a.download=pad(current.id)+'-'+current.name.toLowerCase().replace(/\s+/g,'-')+'-'+mode+'.txt'
  document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),2000)
}
$('resetBrief').onclick=()=>{drafts.delete(current.id);show(current,false);status('Defaults restored')}
$('random').onclick=()=>{
  const candidates=matches.filter(e=>e!==current)
  show(candidates[Math.floor(Math.random()*candidates.length)])
}
$('star').onclick=()=>{
  if(saved.has(current.id))saved.delete(current.id)
  else saved.add(current.id)
  try{localStorage.setItem(storageKey,JSON.stringify([...saved]))}catch{persistent=false}
  savedState();filter(false)
  if(!persistent)status('Bookmarks last for this session')
}
$('favorites').onclick=()=>{onlySaved=!onlySaved;savedState();filter()}
$('clear').onclick=()=>{$('query').value='';$('category').value='';onlySaved=false;savedState();filter()}
$('help').onclick=()=>$('manual').showModal()
$('query').oninput=()=>filter()
$('category').onchange=()=>filter()
$('browse').onclick=()=>openLibrary(true)
$('dismiss').onclick=$('shade').onclick=()=>openLibrary(false)
narrow.addEventListener('change',()=>openLibrary(false))
form.addEventListener('input',()=>sync())
form.addEventListener('submit',e=>e.preventDefault())
document.querySelectorAll('[data-mode]').forEach(b=>b.onclick=()=>{mode=b.dataset.mode;sync({resetScroll:true})})
window.addEventListener('keydown',e=>{
  if($('manual').open||$('viewer').open)return
  if(e.key==='Escape'&&document.body.classList.contains('open'))openLibrary(false)
  if(e.key==='/'&&!e.metaKey&&!e.ctrlKey&&!e.altKey&&!/INPUT|SELECT|TEXTAREA/.test(e.target.tagName)){
    e.preventDefault()
    if(narrow.matches)openLibrary(true)
    $('query').focus()
  }
})
const fromURL=()=>all.find(e=>e.id===Number(location.hash.slice(1)))
window.addEventListener('hashchange',()=>show(fromURL()))
filter(false)
show(fromURL()||all.find(e=>e.id===8)||all[0])
const demos=JSON.parse($('examples').textContent)
const ids=[8,19,214]
function displayDemo(){
  $('stage').srcdoc=demos[$('demo').selectedIndex]
}
$('demos').onclick=()=>{
  $('demo').selectedIndex=Math.max(ids.indexOf(current.id),0)
  $('viewer').showModal()
  displayDemo()
}
$('demo').onchange=displayDemo
$('closeDemo').onclick=()=>$('viewer').close()
$('viewer').onclose=()=>{$('stage').removeAttribute('srcdoc')}
$('useDemo').onclick=()=>{
  const n=$('demo').selectedIndex
  const e=all.find(e=>e.id===ids[n])
  $('viewer').close()
  $('query').value=''
  $('category').value=''
  onlySaved=false
  filter(false)
  const draft=drafts.get(e.id)
  const empty=!draft || Object.entries(draft).every(([key,value])=>key==='mode' ? value==='close' : !value.trim())
  if(empty&&n===1)drafts.set(e.id,{brand:'Dewline',purpose:'a water quality exhibit for museum visitors',action:'Compare samples',audience:'families exploring a science museum'})
  if(empty&&n===2)drafts.set(e.id,{mode:'ask'})
  show(e)
}
$('saveDemo').onclick=()=>{
  const i=$('demo').selectedIndex
  const url=URL.createObjectURL(new Blob([demos[i]],{type:'text/html;charset=utf-8'}))
  const a=document.createElement('a')
  a.download=['ionwake','dewline','scorchline'][i]+'.html';a.href=url
  document.body.append(a);a.click();a.remove()
  setTimeout(()=>URL.revokeObjectURL(url),2000)
}
