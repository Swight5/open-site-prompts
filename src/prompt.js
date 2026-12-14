// Pure shared renderer for Markdown, the command line and the offline library.
function compose(entry, options = {}) {
  const value = key => String(options[key] ?? '').trim()
  const mode = value('mode') || 'close'
  if (!['close', 'remix', 'ask'].includes(mode)) throw new Error('Choose close, remix or ask')
  const brand = value('brand') || entry.brand
  const purpose = value('purpose') || entry.purpose
  const notes = [value('audience') && 'Audience — ' + value('audience'),
    value('action') && 'Primary action — ' + value('action'),
    value('palette') && 'Replacement palette — ' + value('palette'),
    value('notes') && 'Other requirements — ' + value('notes')].filter(Boolean)
  const rules = {
    close: 'Build immediately. Preserve the composition, scale, contrast and focal point below. If I attach a reference, use it to refine spacing and proportions. The written brief works on its own.',
    remix: 'Build immediately. Keep the spatial hierarchy and interaction pattern. Invent a new visual subject, words and art direction for the selected audience. Translate the scene and controls into this business, including the next step after a click.',
    ask: 'Before coding, ask me up to three short questions together about missing identity, audience, action or art direction. Offer a concrete default for each. Wait for my response. If I say “surprise me”, make coherent choices and proceed. Apply my choices throughout the interface.'
  }
  const stock = 'Use an editable, responsive index.html with inline CSS and JavaScript that runs offline without imports. Return the complete file or create it in the workspace.'
  const output = value('stack') || stock
  const palette = value('palette') ? 'Map the replacement colors onto the same light, dark and accent roles. These replace the original color names and samples.' :
    'Palette starting points — ' + entry.palette.join(' ') + '. Use the described color roles and adjust for readable contrast.'
  const custom = notes.length || value('purpose') ? 'Treat the project details above as overrides. Adapt any conflicting subject, color, label, example or interaction below to serve this project.' : ''
  const paragraphs = [
    'Create a finished, responsive website for ' + brand + '.\nProject — ' + purpose.replace(/[. ]+$/,'') + '.',
    ...notes,
    rules[mode] + (custom ? ' ' + custom : ''),
    'FIRST VIEW\n' + entry.scene + '\n' + palette,
    'BEHAVIOR AND MOBILE\n' + entry.behavior,
    'ART DIRECTION\n' + entry.craft,
    'BUILD\n' + output + ' Keep brand, copy, colors, media and example data in one named configuration or theme. Write original, specific copy. Use supplied or original assets. If a visual is missing, draw a detailed local substitute. Do not embed the reference, copy logos, invent endorsements or use empty image slots.',
    'Finish the main flow with a visible result and a way back. Give every visible control a purpose. Label simulated data and keep demo submissions local. Support keyboard focus, touch targets of at least 44px and reduced motion. Keep text selectable. Keep the first screen free of extra sections or explanatory UI.',
    'CHECK\nVerify 1440×900, 768×1024, 390×844 and 320×568. Measure horizontal overflow after fonts and artwork load. Check the title, action and longest labels in each state, including open panels. Fit canvases to their container. Exercise the main control and reverse it. Fix issues before delivery. Distinguish checks you ran from anything still unverified.'
  ]
  return paragraphs.join('\n\n')
}
if (typeof module !== 'undefined') module.exports = compose
