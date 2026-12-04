// node schedule.mjs → art/*.jpg (every poster at 1080×1350) and feeder.json (the 12-week calendar, ready for feeder).
// The posts, dates and captions are the ones index.html shows: this reads them from the page, so there is one calendar.
// NOT loaded anywhere: feeder.json goes to ~/dobby/feeder/campaigns/miyagi-us-board.json once the US accounts are in Buffer.
// `node schedule.mjs --text` skips the images.
import { createRequire } from 'node:module'
import { mkdirSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { execFileSync } from 'node:child_process'

const HERE = dirname(fileURLToPath(import.meta.url))
const { chromium } = createRequire(join(HERE, '../../node_modules/'))('playwright')
const RAW = 'https://raw.githubusercontent.com/danybgoode/MiyagiSanchez-Product/main/campaign/us-board/art/'
const SITE = 'https://miyagisanchez.com'
// Where each corkboard poster lands: a maker's poster on its own /us/booth (keys in the storefront's lib/booth.ts), a buyer's on the board.
const CORK = ['/us/booth?poster=lost', '/us', '/us/booth?poster=wanted', '/us/booth?poster=missing', '/us/booth?poster=roommate', '/us/promise',
  '/us', '/us/booth?poster=moving', '/us', '/us/booth?poster=free', '/us', '/us']
// Tied to its day: Dec 23 (last-minute gift), Dec 30 (new year), Feb 8 and 10 (Valentine's countdown).
const STRICT = new Set(['cork-09', 'marquee-02', 'marquee-03', 'marquee-09'])
const HOLD = { test: 'one signed-in try on a US shop first (Roadmap us-board sprint-4.md)', shops: 'needs real US shops to show', person: 'needs a maker, their photo and their yes' }

execFileSync('python3', ['-I', join(HERE, 'build.py')])
const browser = await chromium.launch()
const page = await browser.newPage({ viewport: { width: 1080, height: 1350 } })
await page.goto(pathToFileURL(join(HERE, 'index.html')).href, { waitUntil: 'networkidle' })
const posts = await page.evaluate(() => posts.map((p) => ({ w: p.w, k: p.k, c: p.c, g: p.g, art: p.art, day: `${p.d.getFullYear()}-${String(p.d.getMonth() + 1).padStart(2, '0')}-${String(p.d.getDate()).padStart(2, '0')}` })))
const KIND = { Corkboard: 'cork', Marquee: 'marquee', 'Catalog page': 'plate', 'New on the board': 'maker' }
mkdirSync(join(HERE, 'art'), { recursive: true })

const out = []
for (const p of posts) {
  const id = `${KIND[p.k]}-${String(p.w + 1).padStart(2, '0')}`
  const path = p.k === 'Corkboard' ? CORK[p.w] : p.k === 'Marquee' && p.w === 0 ? '/us/promise' : p.k === 'Catalog page' ? '/us/booth' : '/us'
  const link = (source) => `${SITE}${path}${path.includes('?') ? '&' : '?'}utm_source=${source}&utm_medium=organic&utm_campaign=us-board&utm_content=${id}`
  const post = { id, at: `${p.day} 12:00`, ...(STRICT.has(id) ? { strict: true } : {}), ...(HOLD[p.g] ? { hold: true, _why: HOLD[p.g] } : {}) }
  if (p.k === 'New on the board') { out.push({ ...post, _idea: p.c, channels: { instagram: {}, threads: {} } }); continue }
  const words = await page.evaluate((html) => {
    document.body.innerHTML = `<div id="shot" style="width:1080px;height:1350px">${html}</div>`
    document.body.style.cssText = 'margin:0;background:#fff'
    const el = document.querySelector('#shot .p'); el.style.borderRadius = '0'
    const label = [...el.querySelectorAll('h4,.paper p,.mq b,.p>p')].map((n) => n.textContent.replace(/\s+/g, ' ').trim())
    return label.join(' · ')
  }, p.art)
  if (!process.argv.includes('--text')) { await page.waitForTimeout(250); await page.locator('#shot').screenshot({ path: join(HERE, 'art', `${id}.jpg`), type: 'jpeg', quality: 82 }) }
  const what = { Corkboard: 'A paper flyer pinned to a corkboard', Marquee: 'A roadside letter sign at dusk', 'Catalog page': 'A page from an old mail-order catalog' }[p.k]
  out.push({ ...post, images: [{ url: `${RAW}${id}.jpg`, alt: `${what}: ${words}` }], channels: {
    instagram: { text: `${p.c}\n\nLink in bio.\n\n#madebysomebody #handmade` },
    threads: { text: `${p.c}\n\n${link('threads')}`, at: `${p.day} 12:30` },
  } })
}
await browser.close()

// What a reader would catch and a file would not.
const problems = []
for (const p of out) for (const [ch, o] of Object.entries(p.channels)) {
  const max = ch === 'threads' ? 500 : 2200
  if ((o.text ?? '').length > max) problems.push(`${p.id}/${ch}: ${o.text.length} characters, the limit is ${max}`)
  if (/\[[a-z]+\]/i.test(o.text ?? '')) problems.push(`${p.id}/${ch}: a blank to fill in`)
  if (/\$4\.25|set up (the|your) first|we set up/i.test(o.text ?? '')) problems.push(`${p.id}/${ch}: a promise we took back`)
}
if (problems.length) { console.error(problems.join('\n')); process.exit(1) }
writeFileSync(join(HERE, 'feeder.json'), `${JSON.stringify({ account: 'miyagius', timezone: 'America/New_York', late_grace_hours: 6, min_gap_hours: 2,
  _source: 'miyagisanchez-product/campaign/us-board (schedule.mjs). Generated: edit data.js and run it again.', channels: { instagram: 'auto', threads: 'auto' }, posts: out }, null, 1)}\n`)
console.log(`${out.length} posts, ${out.filter((p) => p.hold).length} on hold, ${out.filter((p) => !p.hold).length} ready`)
