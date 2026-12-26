/**
 * Klurbanor 40 and on: levels built round portals, conveyor belts and breakable walls (and the
 * older pieces). Same rules as the rest (src/data/klurbanor.ts): each has a plan the scripted
 * driver can finish, and tests/klurbanor.test.ts shows the wrong way failing.
 */
import { block, kicker, pillar, ramp, type PuzzleLevel } from './klurbanor'

const WALL = 30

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
 * 41 · Hissringen. From the start the kicker throws you into a ring hanging over the chasm, which
 * is no way across: it puts you back on top of the high hill behind the start. But from up there
 * the run down is far longer, and the same kicker throws you clean over the ring and the wall.
 */
const hissringen: PuzzleLevel = {
  id: 'n41',
  name: 'Hissringen',
  hint: 'Ringen leder inte över. Den leder upp, till en fartremsa. Ta om backen därifrån.',
  theme: 'canyon',
  geom: {
    bottom: -30,
    polygons: [
      [[-54, WALL + 20], [-50, WALL + 20], [-50, 30], [-36, 30], ...ramp(-36, 30, -12, 13).slice(1), [-4, 13], ...ramp(-4, 13, 30, 0).slice(1), [38, 0], ...kicker(38, 0, 4, 1.6).slice(1), [42, -40], [-54, -40]],
      [[70, -40], [70, 9], [74, 9], [74, 4], [110, 4], [110, WALL], [114, WALL], [114, -40]],
    ],
    portals: [{ x: 63, y: 6, tx: -46, ty: 31.6, r: 2 }],
    pads: [{ kind: 'boost', x0: -42, x1: -36, y: 30, power: 20 }, { kind: 'boost', x0: 26, x1: 37, y: 0, power: 20 }],
  },
  start: { x: -8, y: 13 },
  gems: [{ x: -40, y: 31.5 }, { x: 67, y: 11 }, { x: 90, y: 5.5 }],
  goal: { x: 100, y: 5 },
  plan: [{ x: 100, speed: 40 }],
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
  gems: [{ x: 12, y: 1.5 }, { x: 40.5, y: 19 }, { x: 58.5, y: 31 }],
  goal: { x: 86, y: 35 },
  plan: [{ x: 21, speed: 2 }, { x: 40, speed: 2 }, { x: 58, speed: 2 }, { x: 86, speed: 3 }],
}

/**
 * 43 · Två ringar. The yellow door is shut, and its key lies on a walled-in ledge high above the
 * start. The only way up is a ring behind you: back into it. Up there a second ring brings you
 * down again, past the start, and now the door is open.
 */
const tvaRingar: PuzzleLevel = {
  id: 'n43',
  name: 'Två ringar',
  hint: 'Nyckeln ligger högt uppe. Ringen dit finns bakom dig.',
  theme: 'woods',
  geom: {
    bottom: -30,
    polygons: [
      [[-34, WALL], [-30, WALL], [-30, 0], [80, 0], [80, WALL], [84, WALL], [84, -40], [-34, -40]],
      // The key ledge, walled in.
      [[-26, 14], [-2, 14], [-2, 20], [-3, 20], [-3, 15], [-25, 15], [-25, 20], [-26, 20]],
    ],
    portals: [
      { x: -18, y: 1.4, tx: -21, ty: 16.4 },
      { x: -7, y: 16.4, tx: 26, ty: 1.4 },
    ],
    doors: [{ poly: block(48, 0, 49, WALL), key: 0 }],
  },
  start: { x: 0, y: 0 },
  gems: [{ x: -13, y: 16 }, { x: -10, y: 1.5 }, { x: 64, y: 1.5 }],
  goal: { x: 72, y: 1 },
  plan: [{ x: -18, speed: -4 }, { x: -7, speed: 3 }, { x: 72, speed: 4 }],
}

/**
 * 44 · Medvind. A chasm wider than the car can jump at full speed. But the last stretch before
 * the edge is a belt running your way: drive on it and its speed adds to yours.
 */
const medvind: PuzzleLevel = {
  id: 'n44',
  name: 'Medvind',
  hint: 'Bandet går åt ditt håll. Gasa på det, så går det fortare än bilen kan.',
  theme: 'stunt',
  geom: {
    bottom: -30,
    polygons: [
      [[-14, WALL], [-12, WALL], [-12, 6], [44, 6], [44, -40], [-14, -40]],
      [[62, -40], [62, 0], [100, 0], [100, WALL], [104, WALL], [104, -40]],
    ],
    pads: [{ kind: 'belt', x0: 16, x1: 44, y: 6, power: 7 }],
  },
  start: { x: 0, y: 6 },
  gems: [{ x: 8, y: 7.5 }, { x: 54, y: 4.5 }, { x: 80, y: 1.5 }],
  goal: { x: 90, y: 1 },
  plan: [{ x: 90, speed: 30 }],
}

/**
 * 45 · Rulltrappan. The slope up to the goal is far too steep to drive: the wheels just spin and
 * the car slides back. But it is a belt, running upwards. Stand still on it (both pedals hold the
 * wheels) and it carries you to the top.
 */
const rulltrappan: PuzzleLevel = {
  id: 'n45',
  name: 'Rulltrappan',
  hint: 'För brant att köra. Stå still på bandet (båda pedalerna), så bär det dig upp.',
  theme: 'canyon',
  geom: {
    bottom: -30,
    polygons: [
      [[-14, WALL], [-12, WALL], [-12, 0], [20, 0], [40, 14], [64, 14], [64, WALL], [68, WALL], [68, -40], [-14, -40]],
    ],
    pads: [{ kind: 'belt', x0: 12, x1: 20, y: 0, power: 3 }, { kind: 'belt', x0: 20, x1: 40, y: 0, y1: 14, power: 3 }],
  },
  start: { x: 0, y: 0 },
  gems: [{ x: 6, y: 1.5 }, { x: 30, y: 8.5 }, { x: 50, y: 15.5 }],
  goal: { x: 56, y: 15 },
  plan: [{ x: 15, speed: 3 }, { x: 40, speed: 3, hold: true }, { x: 56, speed: 3 }],
}

/**
 * 46 · Krossa. A plank wall bars the tunnel, and the plate on it says how fast you must hit it.
 * From the start there is not room enough to get up to that: back up first, all the way.
 */
const krossa: PuzzleLevel = {
  id: 'n46',
  name: 'Krossa',
  hint: 'Skylten säger hur fort du måste köra in i plankorna. Ta sats!',
  theme: 'woods',
  geom: {
    bottom: -30,
    polygons: [
      [[-34, WALL], [-30, WALL], [-30, 0], [70, 0], [70, WALL], [74, WALL], [74, -40], [-34, -40]],
      block(4, 4, 40, WALL),
    ],
    breakables: [{ poly: block(10, 0, 11, 4), speed: 11 }],
  },
  start: { x: 0, y: 0 },
  gems: [{ x: -22, y: 1.5 }, { x: 24, y: 1.5 }, { x: 54, y: 1.5 }],
  goal: { x: 62, y: 1 },
  plan: [{ x: -26, speed: -5 }, { x: 62, speed: 30 }],
}

/**
 * 47 · Golvet ger vika. The yellow key is under the floor, and the floor holds when you drive
 * over it: it takes a hard landing to go through. The trampoline gives you the height for one.
 * Down there a ring takes you up again, and on through the open door.
 */
const golvetGerVika: PuzzleLevel = {
  id: 'n47',
  name: 'Golvet ger vika',
  hint: 'Nyckeln ligger under golvet. Det håller för bilar, men inte för en hård landning.',
  theme: 'canyon',
  geom: {
    bottom: -30,
    polygons: [
      [[-14, WALL], [-12, WALL], [-12, 0], [20, 0], [20, -10], [40, -10], [40, 0], [90, 0], [90, WALL], [94, WALL], [94, -40], [-14, -40]],
    ],
    breakables: [{ poly: block(20, -0.6, 40, 0), speed: 13 }],
    pads: [{ kind: 'bounce', x0: 10, x1: 15, y: 0, power: 20 }],
    portals: [{ x: 37, y: -8.4, tx: 46, ty: 1.6 }],
    doors: [{ poly: block(60, 0, 61, WALL), key: 0 }],
  },
  start: { x: 0, y: 0 },
  gems: [{ x: 28, y: -8.5 }, { x: 4, y: 1.5 }, { x: 74, y: 1.5 }],
  goal: { x: 82, y: 1 },
  plan: [{ x: 10, speed: 4 }, { x: 82, speed: 4 }],
}

/**
 * 48 · Bräckliga bron. Old plank bridges over the gorge, and they give way to anyone in a hurry:
 * cross gently. But on the far side a plank wall wants a good speed, so build it up again there.
 */
const brackligaBron: PuzzleLevel = {
  id: 'n48',
  name: 'Bräckliga bron',
  hint: 'Bron brister om du kör fort. Muren efter den brister bara om du gör det.',
  theme: 'woods',
  geom: {
    bottom: -30,
    polygons: [
      [[-14, WALL], [-12, WALL], [-12, 0], [10, 0], [10, -40], [-14, -40]],
      [[50, -40], [50, 0], [100, 0], [100, WALL], [104, WALL], [104, -40]],
      block(76, 4, 90, WALL),
    ],
    breakables: [
      { poly: block(10, -0.6, 20, 0), speed: 9 },
      { poly: block(20, -0.6, 30, 0), speed: 9 },
      { poly: block(30, -0.6, 40, 0), speed: 9 },
      { poly: block(40, -0.6, 50, 0), speed: 9 },
      { poly: block(82, 0, 83, 4), speed: 10 },
    ],
  },
  start: { x: 0, y: 0 },
  gems: [{ x: 30, y: 1.5 }, { x: 62, y: 1.5 }, { x: 88, y: 1.5 }],
  goal: { x: 94, y: 1 },
  plan: [{ x: 52, speed: 6 }, { x: 94, speed: 30 }],
}

/**
 * 49 · Bakvägen. A ring keeps which way you are going, too. Roll into the one in the dip and you
 * come out heading right, into a ring that sends you back to the start. Jump the dip instead, and
 * back into the ring: you come out heading left, the way the goal is.
 */
const bakvagen: PuzzleLevel = {
  id: 'n49',
  name: 'Bakvägen',
  hint: 'Du kommer ut åt samma håll som du åkte in. Vilket håll ska du åt?',
  theme: 'stunt',
  geom: {
    bottom: -30,
    polygons: [
      [[-14, WALL], [-12, WALL], [-12, 0], [21, 0], ...kicker(21, 0, 4, 0.8).slice(1), [25, -3], [31, -3], [31, 0], [44, 0], [44, WALL], [50, WALL], [50, 0], [100, 0], [100, WALL], [104, WALL], [104, -40], [-14, -40]],
    ],
    portals: [
      { x: 28, y: -1.4, tx: 80, ty: 3 },
      { x: 90, y: 1.6, tx: -4, ty: 3 },
    ],
  },
  start: { x: 0, y: 0 },
  gems: [{ x: 8, y: 1.5 }, { x: 38, y: 1.5 }, { x: 70, y: 1.5 }],
  goal: { x: 60, y: 1 },
  plan: [{ x: 38, speed: 12 }, { x: 28, speed: -4 }, { x: 60, speed: -4 }],
}

/**
 * 50 · Baklängeshoppet. The gorge is behind you and the goal on its far side, lower down. Even
 * reversing flat out you would fall short. But the floor is a belt running backwards: reverse
 * with it, and its speed adds to yours.
 */
const baklangeshoppet: PuzzleLevel = {
  id: 'n50',
  name: 'Baklängeshoppet',
  hint: 'Målet är bakom dig. Backa med bandet, så går det dubbelt så fort.',
  theme: 'canyon',
  geom: {
    bottom: -30,
    polygons: [
      [[-80, WALL], [-76, WALL], [-76, -8], [-34, -8], [-34, -40], [-80, -40]],
      [[-16, -40], [-16, 0], [50, 0], [50, WALL], [54, WALL], [54, -40]],
    ],
    pads: [{ kind: 'belt', x0: -16, x1: 30, y: 0, power: -7 }],
  },
  start: { x: 0, y: 0 },
  gems: [{ x: 42, y: 1.5 }, { x: -26, y: -2 }, { x: -50, y: -6.5 }],
  goal: { x: -60, y: -7 },
  plan: [{ x: 44, speed: 4 }, { x: -60, speed: -30 }],
}

/**
 * 51 · Ringkedjan. A chasm no jump can cross, strung with rings and tiny trampoline islands:
 * off the kicker into the first ring, out over an island, bounce into the next ring, and again.
 * Rings and trampolines keep your speed along, so it is all set by how fast you leave the kicker.
 */
const ringkedjan: PuzzleLevel = {
  id: 'n51',
  name: 'Ringkedjan',
  hint: 'Ring, studs, ring, studs. Farten från hoppet bär hela vägen: hitta rätt.',
  theme: 'stunt',
  geom: {
    bottom: -30,
    polygons: [
      [[-14, WALL], [-12, WALL], [-12, 0], [14, 0], ...kicker(14, 0, 4, 1.5).slice(1), [18, -40], [-14, -40]],
      pillar(51, 57, 0),
      pillar(91, 97, 0),
      [[110, -40], [110, 0], [140, 0], [140, WALL], [144, WALL], [144, -40]],
    ],
    pads: [
      { kind: 'bounce', x0: 51, x1: 57, y: 0, power: 14 },
      { kind: 'bounce', x0: 91, x1: 97, y: 0, power: 14 },
    ],
    portals: [
      { x: 28, y: 3, tx: 50, ty: 8 },
      { x: 73, y: 5, tx: 90, ty: 8 },
    ],
  },
  start: { x: 0, y: 0 },
  gems: [{ x: 6, y: 1.5 }, { x: 64, y: 12 }, { x: 104, y: 12 }],
  goal: { x: 126, y: 1 },
  plan: [{ x: 126, speed: 10 }],
}

/**
 * 52 · Fritt fall. A ring keeps your speed, all of it. Drop down the shaft into the ring at its
 * foot, and you come out of the other as fast as you fell: fast enough to go through the plank
 * floor under it, down to the key. Jump the shaft instead and you only find the door shut.
 */
const frittFall: PuzzleLevel = {
  id: 'n52',
  name: 'Fritt fall',
  hint: 'Ringen behåller farten. Fall långt in i den, så kommer du ut med kraft.',
  theme: 'canyon',
  geom: {
    bottom: -30,
    polygons: [
      [[-14, WALL], [-12, WALL], [-12, 20], [30, 20], [30, 0], [40, 0], [40, 14], ...ramp(40, 14, 70, 0).slice(1), [78, 0], [78, -8], [90, -8], [90, 0], [130, 0], [130, WALL], [134, WALL], [134, -40], [-14, -40]],
    ],
    portals: [
      { x: 35, y: 2.4, tx: 84, ty: 5, r: 2.2 },
      { x: 87, y: -6.4, tx: 95, ty: 1.6 },
    ],
    breakables: [{ poly: block(78, -0.6, 90, 0), speed: 15 }],
    doors: [{ poly: block(104, 0, 105, WALL), key: 0 }],
  },
  start: { x: 0, y: 20 },
  gems: [{ x: 85.5, y: -3.5 }, { x: 14, y: 21.5 }, { x: 116, y: 1.5 }],
  goal: { x: 122, y: 1 },
  plan: [{ x: 30, speed: 3 }, { x: 122, speed: 4 }],
}

/**
 * 53 · Glaskupan. A gem shut in a plank box on a pillar in the pit. Jump into it hard enough and
 * you go through it, gem and all, onto the pillar; too gently and you bounce off into the pit,
 * where a ring puts you back at the start to try again.
 */
const glaskupan: PuzzleLevel = {
  id: 'n53',
  name: 'Glaskupan',
  hint: 'Stenen sitter i en plankkupa. Hoppa in i den med fart, annars studsar du av.',
  theme: 'woods',
  geom: {
    bottom: -30,
    polygons: [
      [[-14, WALL], [-12, WALL], [-12, 0], [14, 0], ...kicker(14, 0, 4, 1.5).slice(1), [18, -10], [58, -10], [58, 0], [100, 0], [100, WALL], [104, WALL], [104, -40], [-14, -40]],
      [[27, -10], [27, 0], [44, 0], ...kicker(44, 0, 4, 1.2).slice(1), [48, -10]],
    ],
    breakables: [{ poly: block(27, 0, 30, 5.5), speed: 7.5 }],
    portals: [
      { x: 25.2, y: -8.4, tx: -4, ty: 3 },
      { x: 56.2, y: -8.4, tx: -8, ty: 3 },
    ],
  },
  start: { x: 0, y: 0 },
  gems: [{ x: 28.5, y: 2 }, { x: 40, y: 1.5 }, { x: 80, y: 1.5 }],
  goal: { x: 90, y: 1 },
  plan: [{ x: 90, speed: 30 }],
}

/**
 * 54 · Bagagekarusellen. Two belts, one above the other, going opposite ways, and a ring that
 * takes the bottom one back to the top: a carousel. One gem rides round on the lower belt, so
 * drop off the top gently the first time and go round. Then full gas off the end, with the belt.
 */
const bagagekarusellen: PuzzleLevel = {
  id: 'n54',
  name: 'Bagagekarusellen',
  hint: 'Åk ett varv på karusellen först. Sen full gas med bandet över gapet.',
  theme: 'stunt',
  geom: {
    bottom: -30,
    polygons: [
      [[-20, WALL], [-16, WALL], [-16, 0], [48, 0], [48, -40], [-20, -40]],
      block(-16, 9, 40, 10),
      [[52, -40], [52, 8], [90, 8], [90, WALL], [94, WALL], [94, -40]],
    ],
    pads: [
      { kind: 'belt', x0: 0, x1: 40, y: 10, power: 4 },
      { kind: 'belt', x0: -10, x1: 46, y: 0, power: -4 },
    ],
    portals: [{ x: -6, y: 1.6, tx: -11, ty: 11.6 }],
  },
  start: { x: -2, y: 10 },
  gems: [{ x: 20, y: 1.5 }, { x: 30, y: 11.5 }, { x: 72, y: 9.5 }],
  goal: { x: 80, y: 9 },
  plan: [{ x: 41, speed: 3 }, { x: -9, speed: -1, hold: true }, { x: 80, speed: 30 }],
}

/**
 * 55 · Tidsfönstret. The ring drops you out high over a chasm, where a ferry shuttles to and fro.
 * Come out when the ferry is under you and it carries you across; come out a moment wrong and
 * there is nothing below. Watch the ferry, then go.
 */
const tidsfonstret: PuzzleLevel = {
  id: 'n55',
  name: 'Tidsfönstret',
  hint: 'Titta på färjan. Åk in i ringen när den är under utgången.',
  theme: 'canyon',
  geom: {
    bottom: -30,
    polygons: [
      [[-14, WALL], [-12, WALL], [-12, 0], [22, 0], [22, -40], [-14, -40]],
      [[62, -40], [62, 0], [90, 0], [90, WALL], [94, WALL], [94, -40]],
    ],
    portals: [{ x: 19, y: 1.6, tx: 33, ty: 7 }],
    movers: [{ x0: 29, x1: 39, y: 0, dx: 23, dy: 0, period: 16, dwell: 0.15 }],
  },
  start: { x: 0, y: 0 },
  gems: [{ x: 8, y: 1.5 }, { x: 48, y: 1.6 }, { x: 74, y: 1.5 }],
  goal: { x: 82, y: 1 },
  plan: [{ x: 10, speed: 3, wait: 13 }, { x: 20, speed: 3 }, { x: 30, speed: 0, wait: 24.5 }, { x: 82, speed: 3 }],
}

/**
 * 56 · Vägskälet. Off the kicker fast and you fly into the high ring, which leads up to the key;
 * roll off it gently and you drop into the ring in the dip, which leads to the locked corridor
 * and the goal. You need both roads, in the right order. From the key a ring brings you back.
 */
const vagskalet: PuzzleLevel = {
  id: 'n56',
  name: 'Vägskälet',
  hint: 'Två ringar, två vägar. Fort till nyckeln, sakta till målet.',
  theme: 'woods',
  geom: {
    bottom: -30,
    polygons: [
      [[-40, WALL], [-38, WALL], [-38, 0], [14, 0], ...kicker(14, 0, 4, 1.5).slice(1), [18, -3], [24, -3], [24, 0], [40, 0], [40, WALL], [44, WALL], [44, -40], [-40, -40]],
      [[-34, 14], [-6, 14], [-6, 20], [-7, 20], [-7, 15], [-33, 15], [-33, 20], [-34, 20]],
      [[50, -40], [50, 0], [100, 0], [100, WALL], [104, WALL], [104, -40]],
    ],
    portals: [
      { x: 27, y: 2.6, tx: -28, ty: 16.4 },
      { x: -11, y: 16.4, tx: 2, ty: 1.6 },
      { x: 21, y: -1.4, tx: 60, ty: 2 },
    ],
    doors: [{ poly: block(78, 0, 79, WALL), key: 0 }],
  },
  start: { x: 0, y: 0 },
  gems: [{ x: -20, y: 16 }, { x: 8, y: 1.5 }, { x: 88, y: 1.5 }],
  goal: { x: 92, y: 1 },
  plan: [{ x: 24, speed: 10 }, { x: -12, speed: 4 }, { x: 19, speed: 3 }, { x: 92, speed: 4 }],
}

/**
 * 57 · Fabriken. Everything the belts and planks have taught, in one run: stand still up the
 * escalator, gas with the belt at the top to smash the 54 km/h wall (it is out of reach without
 * the belt), then ease off down the hill: the plank bridge at the bottom gives way at 36 km/h.
 */
const fabriken: PuzzleLevel = {
  id: 'n57',
  name: 'Fabriken',
  hint: 'Stå still i rulltrappan, gasa med bandet in i muren, och sakta ner före bron.',
  theme: 'canyon',
  geom: {
    bottom: -30,
    polygons: [
      [[-14, WALL], [-12, WALL], [-12, 0], [16, 0], [32, 11.2], [70, 11.2], ...ramp(70, 11.2, 100, 0).slice(1), [108, 0], [108, -40], [-14, -40]],
      block(52, 15.2, 74, WALL),
      [[128, -40], [128, 0], [150, 0], [150, WALL], [154, WALL], [154, -40]],
    ],
    pads: [
      { kind: 'belt', x0: 8, x1: 16, y: 0, power: 3 },
      { kind: 'belt', x0: 16, x1: 32, y: 0, y1: 11.2, power: 3 },
      { kind: 'belt', x0: 34, x1: 60, y: 11.2, power: 6 },
    ],
    breakables: [
      { poly: block(62, 11.2, 63, 15.2), speed: 15 },
      { poly: block(108, -0.6, 118, 0), speed: 10 },
      { poly: block(118, -0.6, 128, 0), speed: 10 },
    ],
  },
  start: { x: 0, y: 0 },
  gems: [{ x: 24, y: 7.5 }, { x: 66, y: 12.7 }, { x: 118, y: 1.5 }],
  goal: { x: 140, y: 1 },
  plan: [{ x: 11, speed: 3 }, { x: 32, speed: 3, hold: true }, { x: 70, speed: 30 }, { x: 130, speed: 6 }, { x: 140, speed: 4 }],
}

/**
 * 58 · Lyftet. The lift takes you up the cliff, if you are on it when it sets off (miss it and you
 * drop into the shaft, where a ring brings you back). At the top a belt runs to the edge: gas with
 * it, because the jump over the chasm needs more speed than the car has on its own.
 */
const lyftet: PuzzleLevel = {
  id: 'n58',
  name: 'Lyftet',
  hint: 'Vänta in hissen, stå still uppför, och gasa med bandet över klyftan.',
  theme: 'canyon',
  geom: {
    bottom: -30,
    polygons: [
      [[-14, WALL], [-12, WALL], [-12, 0], [20, 0], [20, -10], [28, -10], [28, 14], [70, 14], [70, -40], [-14, -40]],
      [[85, -40], [85, 10], [120, 10], [120, WALL], [124, WALL], [124, -40]],
    ],
    movers: [{ x0: 20, x1: 28, y: 0, dx: 0, dy: 14, period: 12, dwell: 0.2 }],
    pads: [{ kind: 'belt', x0: 32, x1: 70, y: 14, power: 6 }],
    portals: [{ x: 24, y: -8.4, tx: -4, ty: 3 }],
  },
  start: { x: 0, y: 0 },
  gems: [{ x: 8, y: 1.5 }, { x: 50, y: 15.5 }, { x: 100, y: 11.5 }],
  goal: { x: 110, y: 11 },
  plan: [{ x: 16, speed: 3, wait: 11.6 }, { x: 22, speed: 3 }, { x: 22, speed: 0, wait: 18.5 }, { x: 110, speed: 30 }],
}

/**
 * 59 · Mästarprovet II. The finale, with all the new pieces: gas with the belt through the plank
 * wall, stand still up the escalator, drop down the shaft into the ring and come out fast enough
 * to crash through the plank floor to the key, and take the ring up to the door.
 */
const mastarprovet2: PuzzleLevel = {
  id: 'n59',
  name: 'Mästarprovet II',
  hint: 'Med bandet genom muren, stilla uppför, och rakt ner i schaktet.',
  theme: 'stunt',
  geom: {
    bottom: -30,
    polygons: [
      [[-14, WALL], [-12, WALL], [-12, 0], [46, 0], [62, 11.2], [80, 11.2], [80, -10], [88, -10], [88, 11.2], [94, 11.2], ...ramp(94, 11.2, 110, 0).slice(1), [114, 0], [114, -8], [126, -8], [126, 0], [150, 0], [150, WALL], [154, WALL], [154, -40], [-14, -40]],
      block(26, 4, 44, WALL),
    ],
    pads: [
      { kind: 'belt', x0: 4, x1: 34, y: 0, power: 6 },
      { kind: 'belt', x0: 42, x1: 46, y: 0, power: 3 },
      { kind: 'belt', x0: 46, x1: 62, y: 0, y1: 11.2, power: 3 },
    ],
    breakables: [
      { poly: block(38, 0, 39, 4), speed: 15 },
      { poly: block(114, -0.6, 126, 0), speed: 15 },
    ],
    portals: [
      { x: 84, y: -7.6, tx: 120, ty: 5, r: 2.2 },
      { x: 123, y: -6.4, tx: 131, ty: 1.6 },
    ],
    doors: [{ poly: block(138, 0, 139, WALL), key: 0 }],
  },
  start: { x: 0, y: 0 },
  gems: [{ x: 120.5, y: -3.5 }, { x: 20, y: 1.5 }, { x: 72, y: 12.7 }, { x: 144, y: 1.5 }],
  goal: { x: 146, y: 1 },
  plan: [{ x: 41, speed: 30 }, { x: 47, speed: 3 }, { x: 62, speed: 3, hold: true }, { x: 146, speed: 3 }],
}

export const MORE_LEVELS: PuzzleLevel[] = [portalen, hissringen, portalhissen, tvaRingar, medvind, rulltrappan, krossa, golvetGerVika, brackligaBron, bakvagen, baklangeshoppet, ringkedjan, frittFall, glaskupan, bagagekarusellen, tidsfonstret, vagskalet, fabriken, lyftet, mastarprovet2]
