import { it } from 'vitest'
import { mkdirSync, writeFileSync } from 'fs'
import { puzzleLevel, type PuzzleLevel } from '../src/data/klurbanor'
import { drivePlan } from '../src/game/klurbot'
import { padPolygon, levelBounds, PORTAL_R } from '../src/sim/level'

const SP = '.levelwork'
mkdirSync(SP, { recursive: true })
/**
 * Level design: drives a Klurbana with one or more plans and writes what happened to
 * .levelwork/d.txt and a picture of the level with each path to .levelwork/d-<id>.svg.
 * Run through scripts/klur.sh plan <id> ['[plan, plan, ...]'] (LIMIT=seconds, VEH=vehicle).
 */
it('design', () => {
  const id = process.env.LEVEL!
  const base = puzzleLevel(id)!
  const plans: PuzzleLevel['plan'][] = process.env.PLANS ? JSON.parse(process.env.PLANS) : [base.plan]
  const limit = Number(process.env.LIMIT ?? 90)
  const lines: string[] = []
  const paths: [number, number][][] = []
  for (const plan of plans) {
    const { run, path, step } = drivePlan({ ...base, plan }, process.env.VEH ?? 'runabout', limit)
    const end = path[path.length - 1] ?? [0, 0]
    const t = run.status === 'finished' ? run.finishTime! : run.sim.steps / 60
    lines.push(`[${plan.map((p) => p.speed).join(',')}] => ${run.status} t=${t.toFixed(1)} at (${end[0].toFixed(1)}, ${end[1].toFixed(1)}) gems ${base.gems.length - run.gemsLeft.length}/${base.gems.length} step ${step}`)
    paths.push(path)
  }
  writeFileSync(`${SP}/d.txt`, lines.join('\n') + '\n')
  // Picture.
  const g = base.geom
  const b = levelBounds(g)
  const x0 = Math.max(b.minX, -16), x1 = b.maxX + 2
  const y1 = Math.min(b.maxY, 40) + 8, y0 = Math.max(g.bottom, -20) - 2
  const k = 15
  const X = (x: number) => ((x - x0) * k).toFixed(1)
  const Y = (y: number) => ((y1 - y) * k).toFixed(1)
  const poly = (p: [number, number][], fill: string, extra = '') => `<polygon points="${p.map(([x, y]) => `${X(x)},${Y(y)}`).join(' ')}" fill="${fill}" ${extra}/>`
  const out: string[] = []
  out.push(`<svg xmlns="http://www.w3.org/2000/svg" width="${((x1 - x0) * k).toFixed(0)}" height="${((y1 - y0) * k).toFixed(0)}"><rect width="100%" height="100%" fill="#eef6ff"/>`)
  for (let x = Math.ceil(x0 / 10) * 10; x < x1; x += 10) out.push(`<line x1="${X(x)}" x2="${X(x)}" y1="0" y2="9999" stroke="#ccd"/><text x="${X(x)}" y="14" font-size="12">${x}</text>`)
  for (let y = Math.ceil(y0 / 5) * 5; y < y1; y += 5) out.push(`<line y1="${Y(y)}" y2="${Y(y)}" x1="0" x2="99999" stroke="#dde"/><text y="${Y(y)}" x="2" font-size="11">${y}</text>`)
  for (const z of g.zones ?? []) out.push(`<rect x="${X(z.x0)}" y="${Y(Math.min(z.y1, y1))}" width="${((z.x1 - z.x0) * k).toFixed(1)}" height="${((Math.min(z.y1, y1) - Math.max(z.y0, y0)) * k).toFixed(1)}" fill="${z.ay > 9.5 ? '#f0a0e0' : z.ay > 0 ? '#a0f0b0' : z.ay < 0 ? '#c0a0f0' : '#a0d0ff'}" opacity="0.5"/>`)
  for (const p of g.polygons) out.push(poly(p, '#7a6a55', 'stroke="#333"'))
  for (const p of g.ice ?? []) out.push(poly(p, '#bdeeff', 'stroke="#333"'))
  for (const p of g.pads ?? []) out.push(poly(padPolygon(p), p.kind === 'bounce' ? '#e5383b' : p.kind === 'boost' ? '#ffd23f' : p.kind === 'belt' ? ((p.power ?? 0) > 0 ? '#2a9d8f' : '#9d2a6f') : '#bdeeff'))
  for (const w of g.breakables ?? []) out.push(poly(w.poly, '#d4a373', 'stroke="#663" stroke-dasharray="4 2"'))
  for (const d of g.doors ?? []) out.push(poly(d.poly, '#ffc83d'))
  for (const c of g.crumbles ?? []) out.push(`<rect x="${X(c.x0)}" y="${Y(c.y)}" width="${((c.x1 - c.x0) * k).toFixed(1)}" height="${(0.45 * k).toFixed(1)}" fill="#a0522d"/>`)
  for (const m of g.movers ?? []) out.push(`<rect x="${X(m.x0)}" y="${Y(m.y)}" width="${((m.x1 - m.x0) * k).toFixed(1)}" height="${(0.45 * k).toFixed(1)}" fill="#555"/><rect x="${X(m.x0 + m.dx)}" y="${Y(m.y + m.dy)}" width="${((m.x1 - m.x0) * k).toFixed(1)}" height="${(0.45 * k).toFixed(1)}" fill="none" stroke="#555" stroke-dasharray="3 3"/>`)
  for (const p of g.portals ?? []) out.push(`<circle cx="${X(p.x)}" cy="${Y(p.y)}" r="${((p.r ?? PORTAL_R) * k).toFixed(1)}" fill="none" stroke="#3a86ff" stroke-width="4"/><circle cx="${X(p.tx)}" cy="${Y(p.ty)}" r="${((p.r ?? PORTAL_R) * k).toFixed(1)}" fill="none" stroke="#fb8500" stroke-width="4"/>`)
  for (const l of g.loops ?? []) out.push(`<circle cx="${X(l.cx)}" cy="${Y(l.cy)}" r="${(l.r * k).toFixed(1)}" fill="none" stroke="#333" stroke-width="3"/>`)
  for (const gm of base.gems) out.push(`<circle cx="${X(gm.x)}" cy="${Y(gm.y)}" r="6" fill="#b04aff"/>`)
  out.push(`<line x1="${X(base.goal.x)}" x2="${X(base.goal.x)}" y1="${Y(base.goal.y - 1)}" y2="${Y(base.goal.y + 2)}" stroke="#000" stroke-width="4"/>`)
  const colours = ['#e63946', '#1d4ed8', '#2a9d8f', '#f4a261', '#9b5de5', '#06aed5', '#333', '#ff006e', '#8ac926', '#6a4c93']
  paths.forEach((p, i) => {
    // Break the line where the car jumped (a portal) so it does not draw a streak.
    let d = ''
    p.forEach(([x, y], j) => { const jump = j > 0 && Math.hypot(x - p[j - 1][0], y - p[j - 1][1]) > 2; d += `${j === 0 || jump ? 'M' : 'L'}${X(x)},${Y(Math.max(y, y0))} ` })
    out.push(`<path d="${d}" fill="none" stroke="${colours[i % colours.length]}" stroke-width="2.5"/>`)
  })
  out.push('</svg>')
  writeFileSync(`${SP}/d-${id}.svg`, out.join('\n'))
}, 600000)
