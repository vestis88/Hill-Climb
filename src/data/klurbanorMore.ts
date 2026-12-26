/**
 * Klurbanor 40 and on: levels built round portals, conveyor belts and breakable walls (and the
 * older pieces). Same rules as the rest (src/data/klurbanor.ts): each has a plan the scripted
 * driver can finish, and tests/klurbanor.test.ts shows the wrong way failing.
 */
import { block, ground, kicker, pillar, planks, ramp, spike, type PuzzleLevel } from './klurbanor'
import type { Pt } from '../sim/level'

const WALL = 30
const PI = Math.PI
void block; void ground; void kicker; void pillar; void planks; void ramp; void spike; void PI
type P = Pt

/**
 * 40 · Portalen. A chasm far too wide to jump, and a blue ring at its edge: drive in and you come
 * out of the orange ring high over a little island, going just as fast. That speed decides where
 * you land: a gem hangs on the right arc, and the island is short.
 */
const portalen: PuzzleLevel = {
  id: 'n40',
  name: 'Portalen',
  hint: 'In i den blå ringen, ut ur den orange: lika fort som du for in.',
  theme: 'stunt',
  geom: {
    bottom: -30,
    polygons: [
      [[-14, WALL], [-12, WALL], [-12, 0], [24, 0], [24, -40], [-14, -40]],
      pillar(63, 71, 0),
    ],
    portals: [{ x: 21, y: 1.4, tx: 60, ty: 14 }],
  },
  start: { x: 0, y: 0 },
  gems: [{ x: 10, y: 1.5 }, { x: 62, y: 10 }, { x: 67, y: 1.5 }],
  goal: { x: 68, y: 1 },
  goalOnGround: true,
  plan: [{ x: 21, speed: 4 }, { x: 68, speed: 2 }],
}

/**
 * 41 · Evighetsmaskinen. Down the hill, off the kicker and into the ring, which puts you back at
 * the top of the hill, as fast as you went in: so every lap you come down faster. The wall past
 * the ring is too high for the first lap; keep going round until you fly over it.
 */
const evighetsmaskinen: PuzzleLevel = {
  id: 'n41',
  name: 'Evighetsmaskinen',
  hint: 'Varje varv går fortare. Kör runt tills du flyger över ringen och muren.',
  theme: 'canyon',
  geom: {
    bottom: -30,
    polygons: [
      [[-14, WALL], [-12, WALL], [-12, 12], [6, 12], ...ramp(6, 12, 30, 0).slice(1), [44, 0], ...kicker(44, 0, 4, 1.2).slice(1), [48, -40], [-14, -40]],
      [[66, -40], [66, 9], [70, 9], [70, 4], [104, 4], [104, WALL], [108, WALL], [108, -40]],
    ],
    portals: [{ x: 58, y: 5.2, tx: 4, ty: 14.2, r: 1.8 }],
  },
  start: { x: -6, y: 12 },
  gems: [{ x: 20, y: 7.5 }, { x: 62, y: 11 }, { x: 84, y: 5.5 }],
  goal: { x: 96, y: 5 },
  plan: [{ x: 96, speed: 40 }],
}

/**
 * 42 · Portalhissen. Bounce up off the trampoline through the ring, and you come out of the next
 * one higher up, still rising, over the next ledge, with its own trampoline and ring. Up three
 * floors like that. Hit each trampoline gently: too fast and you sail past the ring.
 */
const portalhissen: PuzzleLevel = {
  id: 'n42',
  name: 'Portalhissen',
  hint: 'Studsa upp genom ringen, så kommer du ut en våning upp. Sakta!',
  theme: 'stunt',
  geom: {
    bottom: -30,
    polygons: [
      [[-14, WALL], [-12, WALL], [-12, 0], [30, 0], [30, -40], [-14, -40]],
      block(34, 10, 48, 12),
      block(52, 22, 66, 24),
      [[70, -40], [70, 34], [96, 34], [96, WALL + 20], [100, WALL + 20], [100, -40]],
    ],
    pads: [
      { kind: 'bounce', x0: 21, x1: 26, y: 0, power: 14 },
      { kind: 'bounce', x0: 40, x1: 45, y: 12, power: 14 },
      { kind: 'bounce', x0: 58, x1: 63, y: 24, power: 14 },
    ],
    portals: [
      { x: 24, y: 8, tx: 37, ty: 14, r: 1.8 },
      { x: 43, y: 20, tx: 55, ty: 26, r: 1.8 },
      { x: 61, y: 32, tx: 74, ty: 37, r: 1.8 },
    ],
  },
  start: { x: 0, y: 0 },
  gems: [{ x: 12, y: 1.5 }, { x: 46, y: 13.5 }, { x: 64, y: 25.5 }],
  goal: { x: 86, y: 35 },
  plan: [{ x: 21, speed: 2 }, { x: 40, speed: 2 }, { x: 58, speed: 2 }, { x: 86, speed: 3 }],
}

/**
 * 43 · Två ringar. The yellow key is shut away on a ledge high above, and the only way up is a
 * ring hidden behind the start: back into it. Up there a second ring brings you back down. Then
 * the yellow door is open, and the way on is past it.
 */
const tvaRingar: PuzzleLevel = {
  id: 'n43',
  name: 'Två ringar',
  hint: 'Nyckeln ligger högt uppe. Ringen dit finns bakom dig.',
  theme: 'woods',
  geom: {
    bottom: -30,
    polygons: [
      [[-30, WALL], [-26, WALL], [-26, 0], [80, 0], [80, WALL], [84, WALL], [84, -40], [-30, -40]],
      // The key ledge, walled in.
      [[0, 14], [20, 14], [20, 20], [19, 20], [19, 15], [1, 15], [1, 20], [0, 20]],
      block(40, 2.8, 60, WALL),
    ],
    portals: [
      { x: -18, y: 1.4, tx: 4, ty: 16.4 },
      { x: 16, y: 16.4, tx: 30, ty: 1.4 },
    ],
    doors: [{ poly: block(48, 0, 49, 2.8), key: 0 }],
  },
  start: { x: 0, y: 0 },
  gems: [{ x: 10, y: 16 }, { x: -10, y: 1.5 }, { x: 70, y: 1.5 }],
  goal: { x: 74, y: 1 },
  plan: [{ x: -18, speed: -4 }, { x: 16, speed: 3 }, { x: 74, speed: 4 }],
}

export const MORE_LEVELS: PuzzleLevel[] = [portalen, evighetsmaskinen, portalhissen, tvaRingar]
