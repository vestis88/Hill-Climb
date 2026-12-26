import { it } from 'vitest'
import { mkdirSync, writeFileSync } from 'fs'
import { puzzleLevel } from '../src/data/klurbanor'
import { drivePlan } from '../src/game/klurbot'
/**
 * Level probe: drives a Klurbana with its plan (or PLAN) and logs speed and height between
 * portal passes to .levelwork/probe.txt. Run through scripts/klur.sh probe <id> [seconds] [plan].
 */
it('probe', () => {
  mkdirSync('.levelwork', { recursive: true })
  const lv = puzzleLevel(process.env.LEVEL!)!
  const out: string[] = []
  let last = -1
  let maxV = 0
  let maxY = -99
  const { run } = drivePlan(process.env.PLAN ? { ...lv, plan: JSON.parse(process.env.PLAN) } : lv, 'runabout', Number(process.env.T ?? 40), (run) => {
    const v = run.sim.vehicle.chassis.getLinearVelocity()
    const p = run.sim.vehicle.chassis.getPosition()
    if (process.env.TRACE && run.sim.steps % 30 === 0) out.push(`  t=${(run.sim.steps / 60).toFixed(1)} (${p.x.toFixed(1)},${p.y.toFixed(1)}) vx=${v.x.toFixed(1)}`)
    maxV = Math.max(maxV, v.length())
    maxY = Math.max(maxY, p.y)
    if (run.sim.lastPortal() !== last) {
      last = run.sim.lastPortal()
      out.push(`t=${(run.sim.steps / 60).toFixed(1)} portal -> (${p.x.toFixed(1)},${p.y.toFixed(1)}) v=(${v.x.toFixed(1)},${v.y.toFixed(1)}) | since last: maxV=${maxV.toFixed(1)} maxY=${maxY.toFixed(1)}`)
      maxV = 0
      maxY = -99
    }
  })
  const p = run.sim.vehicle.chassis.getPosition()
  out.push(`end ${run.status} (${p.x.toFixed(1)},${p.y.toFixed(1)}) | since last: maxV=${maxV.toFixed(1)} maxY=${maxY.toFixed(1)}`)
  writeFileSync('.levelwork/probe.txt', out.join('\n'))
})
