import { describe, expect, it } from 'vitest'
import { ENVIRONMENTS, heightFor } from '../src/data/environments'
import { dailyFor } from '../src/data/daily'
import type { Environment } from '../src/data/environments'

/** The biggest jump in height between points 5 cm apart over the first `length` metres. */
function biggestStep(env: Environment, length: number): { x: number; step: number } {
  const h = heightFor(env)
  let worst = { x: 0, step: 0 }
  let prev = h(0)
  for (let x = 0.05; x < length; x += 0.05) {
    const y = h(x)
    if (Math.abs(y - prev) > worst.step) worst = { x, step: Math.abs(y - prev) }
    prev = y
  }
  return worst
}

describe('terrain', () => {
  // A kicker cut off by a set piece used to leave a sheer step, a wall no car could climb.
  it('has no sudden steps on any map', () => {
    for (const env of ENVIRONMENTS.filter((e) => !e.stunt)) expect(biggestStep(env, 6000).step, env.id).toBeLessThan(0.15)
  }, 120000)

  it('has no sudden steps on a year of daily tracks', () => {
    for (let d = 0; d < 365; d++) {
      const day = new Date(Date.UTC(2026, 0, 1 + d, 12))
      const env = dailyFor(day).env
      expect(biggestStep(env, 2500).step, `${env.variant}`).toBeLessThan(0.15)
    }
  }, 300000)
})
