// The skip, Next Up and Still Watching prompts take the theme's colors.
//   node --conditions=browser src/ui/components/player/overlayLook.check.mjs
import assert from 'node:assert/strict'
import { stubUnloadable } from '../../../../scripts/stubUnloadable.mjs'

stubUnloadable()
const { accentButtonFocus, nextUpActionLayout, panelFill } = await import('./overlayLook.js')

const hero = { surface: '#333c57ff', accent: '#ef7d57ff', onAccent: '#1a1c2cff', focus: '#ffcd75ff' }
const glass = { surface: '#0e1117d9', accent: '#0a84ffff', onAccent: '#ffffffff', focus: '#ffffffff' }

// The panel is the theme's surface, more opaque on the tiers that strip the blur.
assert.equal(panelFill(hero, 'high'), '#333c57e0')
assert.equal(panelFill(glass, 'low'), '#0e1117f7')

// Play Next and Continue ring in the focus color where it shows on the accent, and in their ink where it
// barely does, like 8-Bit Hero's gold on its orange or the Moonfin cyan Focus Color on Glass's blue.
assert.equal(accentButtonFocus({ ...hero, focus: '#000080ff' }), '#000080ff')
assert.equal(accentButtonFocus(hero), '#1a1c2cff')
assert.equal(accentButtonFocus({ ...glass, focus: '#00a4dcff' }), '#ffffffff')
assert.equal(accentButtonFocus({ ...glass, accent: '#00a4dcff', focus: '#00a4dcff' }), '#ffffffff')

// Air-date cards keep a single 64px close button at the right edge.
const air = nextUpActionLayout({ w: 493, minimal: false, airs: true, playTextWidth: 110, exitTextWidth: 42 })
assert.deepEqual(air, { playW: 1, dismissX: 403, dismissW: 64 })

// Episode cards fit Play Next and Exit inside the card even with long localized labels.
const ext = nextUpActionLayout({ w: 493, minimal: false, airs: false, playTextWidth: 110, exitTextWidth: 42 })
assert.equal(ext.dismissW, 82)
assert.ok(ext.dismissX + ext.dismissW <= 493 - 26)

const minLong = nextUpActionLayout({ w: 435, minimal: true, airs: false, playTextWidth: 320, exitTextWidth: 200 })
assert.equal(minLong.dismissW, 150)
assert.equal(minLong.dismissX + minLong.dismissW, 435 - 26)

console.log('overlayLook ok')
