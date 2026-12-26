// Turns an SVG into a PNG next to it (scripts/klur.sh plan uses it).
const { chromium } = require('playwright')
const fs = require('fs')
;(async () => {
  const f = process.argv[2]
  const svg = fs.readFileSync(f, 'utf8')
  const w = Math.min(+svg.match(/width="(\d+)/)[1], 3000), h = +svg.match(/height="(\d+)/)[1]
  const b = await chromium.launch()
  const p = await b.newPage({ viewport: { width: w, height: h } })
  await p.setContent(`<body style="margin:0">${svg}</body>`)
  await p.screenshot({ path: f.replace('.svg', '.png') })
  await b.close()
})()
