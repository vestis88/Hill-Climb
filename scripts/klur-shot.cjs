// In-game screenshots of Klurbanor: node scripts/klur-shot.cjs OUTDIR id:holdMs:waitMs ...
// (a dev server on port 5199 first: npx vite --port 5199). Holds the gas for holdMs, waits waitMs.
const { chromium } = require('playwright')
;(async () => {
  const out = process.argv[2]
  const jobs = process.argv.slice(3).map((a) => a.split(':'))
  const b = await chromium.launch()
  const p = await b.newPage({ viewport: { width: 1080, height: 778 } })
  p.on('pageerror', (e) => console.log('ERR', e.message))
  const unlocked = [...Array.from({ length: 12 }, (_, i) => `klur:k${i + 1}`), ...Array.from({ length: 60 }, (_, i) => `klur:n${i + 13}`)]
  await p.addInitScript((u) => localStorage.setItem('ridgeline.save', JSON.stringify({ version: 1, coins: 1000, players: ['Wille'], unlocked: u })), unlocked)
  await p.goto('http://localhost:5199/Hill-Climb/'); await p.waitForTimeout(900)
  for (const [id, hold, wait] of jobs) {
    await p.click('.tile[data-act="puzzles"]').catch(() => {}); await p.waitForTimeout(500)
    await p.evaluate((id) => document.querySelector(`[data-go="${id}"]`).scrollIntoView(), id); await p.click(`[data-go="${id}"]`); await p.waitForTimeout(3400)
    await p.keyboard.down('ArrowRight'); await p.waitForTimeout(+hold); await p.keyboard.up('ArrowRight'); await p.waitForTimeout(+(wait || 0))
    await p.screenshot({ path: `${out}/pz-${id}.png` })
    await p.click('#endRun').catch(() => {}); await p.waitForTimeout(1600)
    await p.click('#results [data-act="garage"]').catch(() => {}); await p.waitForTimeout(500)
  }
  await b.close()
})()
