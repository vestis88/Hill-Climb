# Ridgeline (working title)

An original 2D physics hill-climb driving game for iPhone and iPad, built as an
installable web app. See [PLAN.md](PLAN.md) for the build plan and task list.

## How the game works

You drive as far as you can along a hilly track before you run out of fuel or
land on your head. Coins you pick up along the way pay for upgrades, and
upgrades let you get further on the next run. There are no ads and nothing to
buy: every coin is earned by driving.

The game is in Swedish: every screen, button and in-game text (the code and this README stay
in English). Vehicle and track names are Swedish too: Buggyn (code id `runabout`), Crossen
(`scrambler`), Bjässen (`hauler`) and Träskkryparen (`rover`); Gröna ängar, Kraterfälten,
Frostpasset, Dynhavet, Röda kanjonen, Månskensskogen and Stuntbanan. The README uses the English code names.

### Vehicles

| Vehicle | Unlock | Character |
|---|---|---|
| Runabout | free | Small, light car; easy to handle |
| Scrambler | 6,000 coins | Two-stroke motocross bike; quick, spins fast in the air, flips easily. Wheelies are rider-controlled: full gas lifts the front at launch, and on the back wheel the nose rises steadily on the gas and drops when you let go, so you feather it (hold the gas and it loops). Land on the back wheel balanced, nose well up, to carry a wheelie on; land low or hard and the front slaps down. Its suspension bottoms out on a bump stop before the tyres reach the mudguards |
| Hauler | 15,000 coins | Heavy 4x4; slow, very stable, climbs almost anything once upgraded |
| Marsh Rover | 10,000 coins | Amphibious buggy on balloon paddle tyres: puddles do not slow it, and on slippery ground (snow, ice, mud, sand) its studs keep a grip of at least 0.7 (0.95 with Tyres maxed). The best in Frost Pass and Moonlit Woods at low and mid levels; on grass and rock about even with the others. Fourth upgrade: Lighter hull |

Each vehicle has its own four upgrades and its own base and fully upgraded
values. Backflipping on launch is part of the game: feathering the gas is the
skill. The Runabout and the Hauler are **launch-safe**: at base, fully upgraded
or with any single upgrade maxed, full gas from a standstill on flat ground
does not flip them (on Green Meadows and Frost Pass). Mixed in-between setups
can, and the Scrambler can at any time.

Five more (phase 6):

| Vehicle | Price | Character |
|---|---|---|
| Traktorn (tractor) | 8,000 coins | Huge rear wheels, tiny front, low and forward weight: very slow but climbs almost anything and hardly ever tips backwards; good for young drivers. Its fourth upgrade adds front-wheel drive |
| Kartingen (go-kart) | 9,000 coins | Low, light and fast on tiny wheels with almost no suspension: brilliant on smooth maps (Dynhavet), skittish on bumps; a racer |
| Snöskotern (snowmobile) | 12,000 coins | A track on four bogie wheels and a ski in front: the studded track never grips less than 0.75 on snow and ice (1.0 fully upgraded), so it is the best on Frostpasset |
| Månlandaren (moon lander) | 14,000 coins | A light buggy with two thrusters: hold BOOST (or Space) to fire them, pushing along the buggy's up direction (lift off, hover, or tilted, push forward) from a small tank (the RAKET bar) that refills on the ground. Its fourth upgrade, Större tankar, makes the tank last longer and refill faster. Made for Kraterfälten |
| Monstertrucken (monster truck) | 18,000 coins | Giant soft wheels on long bouncy suspension, big air and easy backflips (Voltkontroll upgrade); heavy and thirsty, it burns fuel 40 % faster (`fuelUse`) |

### Environments

| Environment | Unlock | What is different |
|---|---|---|
| Green Meadows | free | Rolling grassy hills, many jumps; slightly light gravity (9) |
| Crater Fields | 4,000 coins | Low gravity (4.2), big crests and long floaty jumps; flips come easily |
| Frost Pass | 10,000 coins | Icy ground with far less grip, steeper and bumpier |
| Dune Sea | 7,000 coins | Long rolling sand dunes, loose sand (less grip), big dune jumps; fast. Cacti and blowing sand |
| Red Canyon | 14,000 coins | Steep rocky climbs with good grip; rare, gentle jumps (kickers on steep ground were unsurvivable). Red cliffs at late afternoon |
| Moonlit Woods | 20,000 coins | Night forest: muddy and slippery, bumpy with roots. Moon, stars, fireflies, glowing mushrooms |
| Stuntbanan | 16,000 coins | A stunt arena where timing decides everything (below). Sunset, tyre stacks and pennants |

**Puddles** lie on gentle stretches of three maps: rain puddles on Green Meadows, slush on
Frost Pass and deep mud in Moonlit Woods. A wheel in one drags the vehicle back (mud most)
and has less grip, with splashes and a splash sound. They are in fixed places, the same
every run.

Gravity is the same in the air as on the ground. A test checks that a
half-upgraded Runabout and Hauler can get through the first 300 m of every
map (`tests/stages.test.ts`).

Every environment is endless and the same every run: the hills grow taller
and steeper with distance, up to a limit, so there is always further to go.
Kicker ramps (a ramp that steepens to a lip, then a drop) throw the car into
the air regularly, so holding full gas all the way does not work: you have
to ease off and balance the car in the air. Green Meadows has the most.

**Stuntbanan** (`sim/stunt.ts`) is built differently: a gentle roll between stunt features,
one every 78 m or so, in a fixed pattern picked by the seed and growing harder with distance:

- **Loop** (r 6 to 7.6 m, after a 20 m run-up dropping 4.5 m): a full loop. Too slow and you drop
  off at the top. A loop only counts when ridden round on the ring: falling off at the top and
  dropping through the middle does not. Base vehicles mostly make the first loop, half-upgraded
  ones most loops; the ring is real physics: only the part of it the car should be on is solid
  at a time (in at the bottom, up the right side, over the top, down the left), so you can drive
  in and out. Each loop pays 200 coins and counts as a trick in a combo.
- **Pit** (3.5 to 10 m wide): a lip and a deep pit. Too slow or too early off the gas and you
  fall in, which ends the run; clearing it pays 50 coins plus 15 per metre and is a trick too.
- **Seesaw**: an 8 m plank on a pivot that rests on its near end and tips as you cross;
  too fast and it throws you.
- **Cliff**: a ramp up to a flat top, then an edge with a drop of 2.5 to 4.5 m and a climb back.
- **Whoops**: quick rollers; full gas over them flips you.

Lying still upside down for a second and a half also ends a run here (a loop can drop a car on
its roof without its head touching). Fuel cans and coins are never placed in pits, loops or on
seesaws, the three stars sit at the top of the second to fourth loops, and it is not one of the
daily challenge's base maps. `tests/stunt.test.ts` covers loops (fast and too slow), pits,
seesaws and that most vehicles get through the first 400 m.

### Klurbanor (puzzle levels)

A mode of its own (tile on the home screen), in the spirit of route-finding bike games: hand-made,
finite levels where **the route matters more than top speed**. Pick up every ◆ gem, then touch
the goal flag; the time counts. There is no fuel, everyone drives at the same tuning (all
upgrades at level 5, no parts) so it is about the driving, and ↻ starts the level again at once.
Each level opens when the one before is finished; the first time the family finishes one pays
600 coins. Records and ghosts are kept per level and player like any track.

- **1 · Två vägar**: a kicker at the start. Fast, and you fly onto the high road, round a loop
  and get shot down into the pit; gentle, and you roll down under the overhang where the gems
  are, then need speed to jump the pit to the goal.
- **2 · Lagom**: the goal is on a pillar just below a cliff edge: too slow drops you into the
  gap before it, too fast sails you past it.
- **3 · Lågt i tak**: a tunnel of rollers with the roof just above your helmet; rush it and you
  bang your head. Then speed again for the hill to the goal.
- **4 · Gungan**: you start at the bottom of a deep valley; the wall ahead is too steep to drive
  up. Rock back and forth to swing up the slope behind you (the gem) and then over the lip.
- **5 · Loopen eller gropen**: the fork again, but now you need both roads: the cave first
  (slowly), up the climb to the high road, round the loop (a gem at its top) and the jump to
  the goal island.
- **6 · Trappan** (tough): stepping stones over a gorge, each at its own height and distance,
  with only a few metres to change speed between jumps. The first jump only works between
  8.5 and 10.5 m/s (about 31-38 km/h); land too far along a stone and there is no room for the next.
- **7 · Fönstret** (tough): a jump under a hanging rock (only 11-12.5 m/s, about 40-45 km/h:
  slower falls short, faster hits your helmet), a drop into a low cave for a gem, out over a
  pit, and a full-speed upward jump through a narrow window between two rocks.

- **8 · Nålsögat** (tough): over the first two gaps a gem hangs in a narrow eye between a rock
  above and a pointed rock below, placed on the measured arc of one speed (11-11.25 m/s, then
  10-10.5 m/s): too fast and your helmet hits the top rock, too slow and you hit the bottom
  one. Then land on a small island with the goal flag, which only counts once you have landed.
- **9 · Avsatserna** (tough): up a cliff in three jumps, each onto a short ledge with a low roof
  over its front; the first jump only works between about 9.75 and 10.75 m/s.
- **10 · Mästarprovet** (hardest): the stepping stones, a loop with a gem at its top, a tunnel of
  rollers (ease off: rushing it bangs your head), then a kicker through a needle's eye (about
  10-10.25 m/s) down onto the goal island.

- **11 · Gungbrädan** (tough): three heavy seesaws over bottomless pits, each tipping onto
  nothing, with the next ledge a little gap away and lower, and a low roof over each plank's
  far half. Only 5-7 m/s works: slower and you cannot jump off the tipped plank, faster and you
  ride up the plank before it tips and hit the roof.
- **12 · Dubbelloopen**: two loops back to back (a gem at each top), then a kicker onto a 4 m
  shelf at a cliff edge with the goal flag (counts once landed): lose speed before the kicker
  and you drop into the pit.

From 13 on, each level is built around a new piece (drawn so you can tell them apart):

- **Studsmatta** (red and white, on springs): throws you straight up at a set speed; how far you
  go sideways is the speed you bring.
- **Fartremsa** (yellow, arrows): speeds you up to its speed (some push backwards).
- **Is** (pale blue): no grip, so you can neither speed up nor brake on it.
- **Dörr och nyckel**: a door opens when you take the gem of its colour.
- **Rasplanka** (wood): falls a moment after a wheel first touches it, and breaks up soon after.
- Some flags only count once you have **stopped** by them.
- **Hiss och färja** (steel plates with yellow-and-black ends, their path dotted): moving
  platforms on their own clocks, waiting a few seconds at each end. Both pedals hold the wheels
  while you ride.
- **Luft** (a faint tinted area with drifting streaks): wind, an updraft, or weak gravity; in a
  pink zone gravity is turned round, so you fall up and drive on the ceiling (where the pedals
  feel back to front).

The levels:

- **13 · Studsmattan**: three trampolines: onto a ledge, out of a deep pit (about 3.5-7 m/s
  off the ledge before it), and up to the goal on a high perch (4-5.5 m/s).
- **14 · Nyckeln**: the yellow key is behind you: back up the slope onto its ledge (gently, or
  you fly off the far end). Through the yellow door, a trampoline to a shelf with the blue key
  (7-8 m/s), back off the shelf, and under it to the blue door.
- **15 · Isbanan**: choose the speed before the ice: off the edge and down an icy valley and
  over a pit (too fast hits the rock over the slope). Then an icy hump with the goal on a patch
  of gravel at its top, where you must stop: only 10.5-12 m/s gets you there and no further.
- **16 · Rasbron**: across the first crumbling bridge without stopping (10 m/s or more). The
  gem is under the second: stop on it and ride a plank down. A trampoline back up, and the last
  bridge falls fast (12 m/s or more).
- **17 · Turbo**: the strip throws you to 20 m/s; brake to 15.5-16.5 for the needle's eye over the
  canyon. A strip round the big loop. The last strip lies before a cliff with the goal at its
  edge: hop over it off the kicker (9-11 m/s) and stop by the flag.
- **18 · Gruvan**: the key is down in the mine. Drop through the hole, back through the mine to
  the key and onto the trampoline, which throws you (backwards) up to the ledge; then forwards
  off the ledge onto the mine roof, over the hole and through the door.
- **19 · Raset**: two floors of crumbling planks. On the top floor only the far planks have a
  floor under them: rush (8 m/s or more). On the next, only the first plank does: creep on and
  stop. At the bottom, the goal is back the way you came.
- **20 · Berg-och-dal**: four hills with icy fronts shaped like kickers and a rock over each top:
  the low hills need 9-11 m/s (faster flies into the rock), the tall ones full speed.
- **21 · Mästarverket**: everything at once: strip and needle's eye, crumbling bridge, icy
  hump, trampoline to the key, the door, and an icy slope to a little gravel patch at the cliff
  edge (roll onto the ice at 2 m/s or less, then stop by the flag).
- **22 · Hissen**: a lift up a cliff (drive on while it waits at the bottom; rush it and the
  shaft is empty), a ferry over a chasm, and a lift down into the tunnel with the goal.
- **23 · Vinden**: a headwind over the first gap (nearly full speed), an updraft that lifts you
  up a wall if you drift into it slowly, and a tailwind that carries you to a little island and
  on to the goal ledge.
- **24 · Månhoppet**: a crater with a quarter of normal gravity: long floating hops onto two
  small rocks (tight speeds: about 9, then 8, then 6-7 m/s) and a long drop to the goal.
- **25 · Färjorna**: three ferries in a row over a chasm, meeting edge to edge in turn: change
  ferry while they wait, hold still while they glide.
- **26 · Upp och ner**: in the pink shaft you fall up: turn the car over on the way to land on
  the ceiling, drive along it (gas takes you left, reverse right), and turn back over as you drop
  out the far end.
- **27 · Takdans**: floor, ceiling, floor, ceiling: gravity turns round in every other stretch,
  so you flip in each fall; gems hang halfway up each fall (a calm 3-4 m/s collects them).
- **28 · Rasvind**: a crumbling bridge into a headwind (full speed or into the gorge), then ice
  with the wind at your back to a short gravel patch at a cliff edge, where you must stop: brake
  to 5 m/s or less before the ice.
- **29 · Nyckelhissen**: a lift up a tower to the yellow key, the yellow door, then two lifts in
  a pit, down one and up the other (changing at the bottom when both are there), to the blue key
  and door.
- **30 · Studstornet**: up a tower: a trampoline to the first ledge, an updraft to the second
  (drift into it slowly, about 2 m/s), and a trampoline to the top (6-8 m/s onto it).
- **31 · Isloopen**: down an icy slope (the pedals do nothing) straight into a loop: floor it
  as soon as the wheels grip in the loop, then over a gap and stop on a little island.
- **32 · Tunga hoppet**: a speed strip, then a jump through air twice as heavy (do not brake
  after the strip), then an updraft that floats you up to the goal ledge.
- **33 · Spegelvägen**: fall up onto a ceiling road, and jump the hole in it off an upside-down
  kicker (8 m/s or more, or you fall up into the pit), then flip back over to land.
- **34 · Byvind**: three island jumps, the wind over each gap blowing its own way: full speed
  into the headwinds, gently (6-10 m/s) with the tailwind, or you fly over the low gem.
- **35 · Rasgropen**: the key lies under the plank bridge: stop on it and let it fall, back up
  for the key, and a trampoline throws you back up past the bridge to the door.
- **36 · Studsstegen**: a row of trampolines with spikes between: each bounce lasts the same, so
  the speed (about 7.5-8 m/s) alone sets the hop length.
- **37 · Tyngdlöst**: a weightless band where you fly in a straight line: off the kicker at
  10-11 m/s to aim through a window in a wall.
- **38 · Klättringen**: three lifts up a cliff, zigzag (forward, back, forward), on one clock.
- **39 · Finalen**: full speed over a crumbling bridge, brake for the trampoline, crawl into the
  updraft, then wait for the ferry over the last chasm.

From 40 on (to 59), three new pieces (`src/data/klurbanorMore.ts`):

- **Portals**: a blue ring and its partner. Drive (or fly) into the blue one and you come
  out of the other's centre going just as fast, the same way, level (and lifted clear if a wheel
  would be in the ground). One-way; the camera jumps with you.
- **Belts** (conveyors, dark with moving ribs): the surface moves, green ribs to the right, red to
  the left. Its speed adds to yours; hold both pedals and it carries you.
- **Plank walls and floors** with a speed plate (km/h): hit them at least that fast and they
  smash (costing a quarter of your speed); slower and they are solid.

- **40 · Portalen**: a ring over a chasm; the speed you go in decides where you land on the island.
- **41 · Hissringen**: the jump from the start lands in a ring that leads back up a higher hill,
  with a boost strip; from there the jump clears the ring and the wall.
- **42 · Portalhissen**: three floors up, bouncing gently off a trampoline into a ring each time.
- **43 · Två ringar**: the key is on a ledge high above; the ring up there is behind the start.
- **44 · Medvind**: a belt your way makes the car faster than its top speed for a wide chasm.
- **45 · Rulltrappan**: a belt up a slope too steep to drive; stand still on it.
- **46 · Krossa**: a plank wall at 40 km/h in a tunnel; back up for a run-up.
- **47 · Golvet ger vika**: the key is under a plank floor that only a hard landing (off a
  trampoline) goes through; a ring leads back up.
- **48 · Bräckliga bron**: plank bridges that break at speed, then a plank wall that needs it.
- **49 · Bakvägen**: rings keep the direction too: jump the dip, then back into its ring.
- **50 · Baklängeshoppet**: the goal is behind you, over a gorge: reverse with the belt.
- **51 · Ringkedjan**: rings and tiny trampoline islands across a chasm; only about 10 m/s off
  the kicker strings them together (9 or 11 breaks the chain).
- **52 · Fritt fall**: drop down a shaft into a ring and come out fast enough to crash through
  the plank floor to the key; jumping the shaft finds the door shut.
- **53 · Glaskupan**: a gem in a plank box on a pillar; jump into it hard. Rings in the pits put
  you back at the start.
- **54 · Bagagekarusellen**: two belts and a ring make a carousel: ride round once for the gem on
  the lower belt, then full gas off the top with the belt.
- **55 · Tidsfönstret**: the ring drops you over a chasm with a ferry going to and fro; go in when
  it is under the exit.
- **56 · Vägskälet**: fast off the kicker into the high ring (the key), gently into the dip's ring
  (the goal), in that order.
- **57 · Fabriken**: stand still up the escalator, gas with the belt through a 54 km/h wall, ease
  off before the plank bridge.
- **58 · Lyftet**: a lift up the cliff, then a jump that needs the belt's speed.
- **59 · Mästarprovet II**: belt and plank wall, escalator, the shaft and ring through the plank
  floor to the key, and up to the door.

Klurbanor show the speed in km/h under the gem counter, for learning what each jump needs, and
after finishing one a **Nästa: …** button goes straight on to the next level.

How it is built: levels are solid polygons (`src/data/klurbanor.ts`, with helpers for ground,
roofs, ramps, kickers and arcs) rather than a height function, so they can have ledges,
overhangs, ceilings and tunnels (`src/sim/level.ts`: head crashes against the polygons, the
ground below a point). Loops are the same physics loops as Stuntbanan's. Each level carries a
`plan` for a scripted driver (`src/game/klurbot.ts`); `tests/klurbanor.test.ts` drives every
level to the goal with it, and checks that the wrong approach fails (too fast on level 1, too
slow on level 2, rushing level 3, driving straight at the wall on level 4, and the speed windows
and wrong routes of the levels after). The special pieces are in `src/sim/level.ts` (pads, doors,
crumbles, ice) and `src/sim/world.ts` (`levelPieces`, `openDoor`); the run opens a door when its
key gem is taken. The plan can also `coast`, `hold` both pedals (riding a belt), and wait to drop `below` a
height (riding a plank down). Designing levels: `scripts/klur.sh` drives plans and draws the
level with each path (`plan`), logs speeds between portal passes (`probe`), and takes in-game
screenshots (`shot`); its output goes to `.levelwork/`.

### The run

- **Fuel** drains while you drive, a little faster with the gas held. Fuel cans
  lie along the track, further apart the further you get; under the fuel gauge,
  "Fuel in 125 m" says how far the next one is. When the tank runs
  dry the engine dies but the run goes on: the car rolls on, and only the
  brake works (it slows the car and tips the nose down in the air; it cannot
  reverse). Roll into a fuel can on an empty tank and you refuel and get a
  **1,000-coin bonus**. The run ends once the car has stood still for a second,
  or has made no new ground for 8 seconds (rocking in a dip).
- **Crashing**: the run ends at once if the driver's head hits the ground.
- **Coins** come from seven places (values in `src/sim/run.ts` and `src/data/track.ts`):
  - coins lying on the track, in small groups, worth more the further out they are;
  - air time: 20 coins per second in the air, for jumps of at least 0.8 s;
  - flips: 100 for a single, 300 for a double, 900 for a triple, 2,000 for a
    quad (and 1,500 more for each rotation beyond), back or front, landing on the wheels (any wheel
    touching, roughly upright relative to the ground; rotation is measured
    against the ground, so ramps and downhill landings count fully);
  - wheelies: 2 coins per metre, for wheelies of at least 10 m (by distance, so a
    fast wheelie pays more than a slow one). A wheelie starts with the front wheels
    up and a back wheel down, moving forward, and lasts until a front wheel touches
    the ground: hops off the back wheel keep it going, but only metres driven with
    a back wheel down count. Long wheelies pay more: each metre is paid at ×2 from
    25 m, ×3 from 50 m, ×4 from 100 m and ×5 from 200 m. A live counter under the
    coins shows the metres, coins and multiplier while you are on the back wheel;
  - distance milestones, a one-off bonus the first time you pass each marker on a track;
  - 1,000 coins for reaching a fuel can on an empty tank.
  - combos: tricks (flips, air time, wheelies) chained one after another, each within 2.5 s on
    the ground of the last, pay a bonus when the chain ends: ×1.5 for two, +0.5 per trick, up to ×4
    (the bonus is the tricks' coins times the multiplier minus one). A messy landing or a crash
    loses the chain; a live counter shows it.
- At the end of a run all coins collected are banked, whether it ended in a crash or an empty tank.
- Crashing costs nothing except the run itself. There are no checkpoints:
  every run starts from the beginning of the track.

### The start

Every run opens with a quick 3, 2, 1, GO (0.7 s a beat, with beeps). The vehicle is held while
a big rev counter shows in the middle of the screen; the gas revs the engine. Revs inside the
green window (66–86 %) at GO give a **perfect start**: a push for about a second, through the
centre of mass so it cannot flip the vehicle (about half a second quicker to 30 m). Revs in
the red (the limiter, if the gas is simply held) are **too many revs**: the wheels spin in a cloud of
smoke (half grip) while a perfect start's push runs in reverse, both for about a second and
fading together, so the vehicle still gets away, just about as much slower as a perfect start is
quicker. Revs below the green start normally, but the engine **bogs**: low chugs and the
revs sag before they pick up (sound and rev counter only). Races and ghosts start their clocks at GO.

Each engine revs at its own pace (`engine.revTime`, idle to the limiter out of gear): the
Scrambler's two-stroke 0.35 s, the Runabout's four 0.6 s, the Marsh Rover 0.85 s and the
Hauler's V8 1.1 s. So the two-stroke needs quick taps to hold the green, while the V8 swells
slowly. While driving, the rev counter and the engine sound follow the wheels at the same pace
(code: `src/sim/launch.ts`).

### Dagens utmaning (daily challenge)

A new track every day, the same on every device, rebuilt from the date alone (code:
`src/data/daily.ts`). The date picks a base map (its look, gravity, grip and puddles; the harder
maps come up less often), one of five terrain styles (Långa vågor, Guppig, Hoppark, Branta
backar, Lugn) that scale its hills, crests, bumps and jumps within safe ranges, a small jitter,
and the seed. Two events run on it: **Dagens lopp**, a 500 m race, and **Dagens oändliga**, an
endless run, each with its own vehicle (two different ones) at a balanced tuning that is the same
for everyone: every upgrade between level 3 and 7, adding up to 20 (the family's own upgrades do
not count). Pick an event in the garage under "Dagens utmaning" and press Kör; it works in rounds
too (everyone drives the set vehicle). Coins are earned as usual.

A third event, **Dagens klurbana**: the date also picks one of the Klurbanor (any of them, open
or not), raced on time in the Runabout at the Klurbanor's usual tuning. Its times are kept for the
day (and in the "Dagens" tab, under Klurbana), apart from the level's own records; finishing it
does not open the level or pay the first-time coins, and there is no "Nästa" button.

Records, ghosts and highscores are kept under the date (a "Dagens" tab in Topplista), and dropped
after two weeks. Quality: a variant steeper than its base map is never used (the next variant of
the same date is tried instead); tests check a year of dates against that, and a scripted driver
finishes both events on a month of tracks.

### Modes: endless and races

Pick a mode in the garage. **Endless** is the classic: drive as far as you can. **Races**
(500 m, 1 km, 2 km) put a chequered finish arch at that distance and time you: the clock
runs in the corner with the metres to go. Crashing or running out of fuel before the line is
a DNF (did not finish). Coins are earned as usual. Bests, ghosts and highscores are kept per
mode: in a race, *best* means the fastest finish, and your ghosts are your fastest and last
runs at that length. Round standings rank finishers by time, then DNFs by how far they got.

### Player colours

Each player has a colour: their vehicle's paint, their helmet, their ghost and their name on
screen. It can be changed in **Utstyrsel** from a palette of 14; a colour another player has is
greyed out with their name, so two players never look alike. The choice is kept in the save.

### Players, rounds and ghosts

- **Code:** the round rules (turns, results, standings, ghosts carried between rounds) live in
  `src/game/round.ts` as plain functions with their own tests (`tests/round.test.ts`).
- **Who plays:** tick Wille, Frans, Johan and/or Bim in the garage. Pressing Kör (Drive) starts a
  round: each ticked player drives once, in turn, on the vehicle and track picked in the garage.
  With several players, a "Ny omgång" screen first shows who starts ("Wille börjar!") and the turn
  order, with a green "Kör, Wille!" button (green buttons always drive; Garaget is offered only
  after the round); the countdown also shows whose turn it is ("Willes tur").
  After each run their results show with a big "Frans tur" button to hand the iPad over; after the
  last turn come the round's standings (with each player's vehicle), then back to the garage.
- **Turbo:** now and then a blue turbo canister sits on the track in place of a coin row (fixed
  places per map, not in the first 100 m): 3 seconds of extra push while the gas is held, with a
  bar under the fuel gauge.
- **Horn:** the horn button (or H) honks; every vehicle has its own horn, synthesised like a real
  one (two-tone car horns, the truck's sliding air-horn chord, bulb horns on the rover and kart, a
  chirp on the moon lander). It changes nothing.
- **Utstyrsel (outfit):** every player's Pip wears a helmet in their colour, with a pattern (Rand,
  Stjärnor, Rutor, Flammor) and a hat (Keps, Cowboyhatt, Tomteluva, Vikingahorn, Krona), all free to
  pick on the Utstyrsel screen; the Guldstjärnor pattern is earned by finding all three hidden
  stars on a map. Ghosts wear their player's outfit too.
- **Uppdrag (missions):** every player has three missions, shown in the garage, each done within
  a single run (backflips, frontflips, air time, a long wheelie, distance on a given map, coins in
  one run, a combo of so many tricks), each paying 100 to 500 coins. A finished one shows in the
  results and is replaced by a new kind; test-mode runs do not count (code: `src/game/missions.ts`).
- **Repris (replays):** in Topplista, ▶ next to a player's best plays that record (their stored best
  ghost on the track and mode) with the camera following it; Tillbaka or the end of the run goes
  back.
- **Musik (settings):** a light, original background loop made in code (a four-chord
  progression with a soft bass, an arpeggio and a little melody, about 104 bpm). It plays in the
  menus and much quieter during runs, so the engine stays on top. On by default; turn it off in
  settings.
- **Delar (parts):** a second layer once upgrades are maxed. Bought once for the family and one
  fitted per vehicle in the garage: Större tank (fuel lasts 30 % longer, 4,000), Stötdämpare
  (softer landings, 4,000), Myntmagnet (coins from twice as far, 6,000), Stegringsmästare (+50 % for
  wheelies, 6,000), Voltbonus (+50 % for flips, 6,000). Not used on the daily challenge
  (code: `src/data/parts.ts`).
- **Hidden stars:** three gold stars per map float high above its first jumps and table-tops,
  so they take a good jump (or the Moon Lander's thrusters). Each pays 250 coins once; all three
  on a map pay 1,000 more and unlock the Guldstjärnor helmet pattern. The garage shows ★ n/3 per
  map; found stars sync (code: `src/game/stars.ts`).
- **Hjälp (settings, per player):** for a young player: fuel lasts 1.6 times longer, too many revs
  at the start just gives a normal start, and on the ground a gentle hand stops the vehicle tipping
  over backwards or onto its nose.
- **Familjen (in Topplista):** every round with several players has a winner, and every cup too;
  the table shows each player's round wins, cups and wins this week, and Veckans vinnare (most
  round wins in the last seven days).
- **Duell (two at once):** with two or more players ticked, the Duell tile splits the screen
  between the first two ticked players, each with their own vehicle and pedals (brake on the
  left and gas on the right of their own half), on the same track and mode, from the same
  countdown. Two layouts, switched during the countdown, in the pause menu or in Settings:
  **Bredvid varandra** (default, landscape): player 1 on the left half, player 2 on the right,
  for sitting next to each other. **Mot varandra** (portrait, forced even if the iPad lies flat
  and reports landscape): player 2 on the bottom half and player 1 on the top half turned upside
  down, for sitting either side of the iPad. When both are done, the further (or faster) wins;
  coins, bests and highscores count as usual (no ghosts are recorded).
  Each player hears their own engine and has their own horn (side by side: player 1 on the left
  speaker, player 2 on the right). Each half also shows the other player, live, faded like a
  ghost, so you can see who is ahead. Pause and Avsluta sit on the split between the halves.
  Before the start, each player picks their vehicle in their own half (remembered per player,
  and also used for their turns in ordinary rounds); **Kör igen** after a duel comes back here.
  Made for the iPad.
- **Tävling (tournament):** with two or more players ticked, the garage's "🏆 Tävling: 3 banor"
  starts a cup on three of the family's maps (different ones when three are owned) in the chosen
  mode. Each track is a round; placings give 5, 3, 2 and 1 points (ties share), the table shows
  after each track ("Nästa bana: Kraterfälten"), and after the third the winner gets a trophy
  (code: `src/game/cup.ts`).
- **Own vehicle each:** in a round with several players, the screen before each turn shows the
  vehicles the family owns and the player picks theirs; the track and mode stay shared. Each
  player's pick is remembered on the device (it starts as the garage's vehicle).
- **Shared garage:** coins, upgrades and unlocks are shared by everyone. Bests, ghosts and the
  highscore board are per name, and distance bonuses count from each player's own best.
- **Ghost riders:** every run is recorded (the vehicle's pose 15 times a second, about 50 KB
  for two minutes) and stored on the device as that player's *last* run on that track, and as
  their *best* when it went further. Each turn you race see-through ghosts with name tags. Records are kept
  per player and track, and also per vehicle ("Wille rekord · Crossen"): the driver always races
  their overall record, their record in the vehicle they are driving when that is a different
  run, and their latest run. Playing alone: those three. In a round with several players: for every player in the round, their
  latest run ("Frans senaste": this round's run, else from the round before, else their saved
  last run) and their record ("Frans rekord"), plus the overall record on the track and mode
  ("Rekord · Johan"), also when its holder is not playing. A run that is both someone's latest and
  a record shows once, as the record. Ghosts fade
  out near your own vehicle, so they never get in the way: invisible when nearly on top of it
  (under 0.6 m), fully visible again from 4 m. Overlapping
  name tags stack. Ghosts replay poses,
  not inputs, so they never affect the physics and still play back after a game update. If
  the device's storage is full, last-run ghosts are dropped first. Ghosts are stored packed
  (`packGhost` in `src/save/ghosts.ts`): under half the size of plain JSON, so more than twice as many fit; older ghosts still load. Resetting progress clears
  ghosts too.
- **Always recorded:** every run is saved as the player's last ghost (and best when it
  went further or faster) and goes on the highscore board; unfinished races are listed as
  DNF with their distance, below the finishers. Runs in test mode (everything unlocked) do
  not count: no bests, highscores or ghosts.
- **Highscores** (garage): the top 10 runs per track, with name, vehicle and distance, plus
  each player's best on that track.

### Progression principle

**Every vehicle starts as the worst version of itself.** The base car is
deliberately slow, short of grip and hard to handle. Upgrades take it from
there to its best version. So when we tune:

- The playtests so far have set the **base** values: about 40 km/h top speed
  (eased into rather than a hard limit),
  a modest engine, tyres that spin on climbs steeper than about 25 degrees.
  These stay weak on purpose.
- Each upgrade moves one group of physics values from its base value
  towards its fully upgraded value. Upgrades never add new behaviour;
  they only change numbers the physics already uses.
- The fully upgraded vehicle is tuned too, and has to feel great but
  still be beatable by the hardest terrain.
- The skill of the game, balancing the car with the pedals in the air, is
  not upgradable. In the air the pedals turn the vehicle with a steady push: the spin builds
  up the longer a pedal is held and eases off towards a soft top (1.5 times the vehicle's spin
  rate, no hard cap), and the other pedal slows the spin before it can turn it the other way,
  so braking in a backflip brakes the backflip (`src/sim/vehicle.ts`). Scripted drivers level
  the car by steering the spin rate (`src/sim/pilot.ts`). Every upgrade level must make a measurable difference.

### Upgrades

Each vehicle has four upgrades chosen to suit it, each with 15 levels. Level 1
is the base vehicle and level 10 its full spec. Levels 11 to 15 are the **galna nivåer**
(orange in Garaget): each carries every value a quarter of the way further past the full spec
again, so level 15 is 2.25 times as far from the base as level 10 (top speed, torque, grip and
so on, clamped where a value would stop making sense). They cost 25 % more per level after
level 10. A level-15 vehicle runs 500 m of Green Meadows 20-35 % quicker than at level 10
(the motocross bike about 7 %), and the beginner-safe launch check only holds up to level 10.

**Driving at a lower level**: each upgrade card in Garaget has − and + to drive that upgrade
at any level up to the one bought (kept on this device). Filled pips are driven, outlined ones
bought but not driven. Buying a new level drives it straight away. Engine, Tyres and
Suspension are shared; the fourth is specific:

| Vehicle | Fourth upgrade | Why |
|---|---|---|
| Runabout | **Drivetrain**: power to the front wheels too | It starts rear-wheel drive; all-wheel drive climbs and pulls better |
| Scrambler | **Flip control**: spins faster in the air | A bike has no front drive; the rider throws it round quicker, so flips (and their coins) come easier |
| Hauler | **Lighter body**: sheds weight | It is already a full-time 4x4; less weight makes it quicker and climb better |

| Upgrade | What you notice | What it changes in the physics |
|---|---|---|
| **Engine** | Faster acceleration and higher top speed; climbs hills it used to stall on | Drive torque, how much pull it keeps at speed, top wheel speed |
| **Tyres** | Wheels spin less on launch and on steep climbs; better braking | Tyre friction |
| **Suspension** | Lands jumps cleanly, stays planted over bumps, harder to tip over | Spring damping, and a lower centre of weight |
| **Drivetrain** | Steadier climbing, power on rough and slippery ground | Drive added at the front wheels |
| **Lighter body** | Quicker off the line, livelier | Chassis mass |
| **Flip control** | Spins up harder and to a higher top in the air | Air spin rate (2.4 to 3.6 rad/s, the soft top 1.5 times that) and the push behind it |

Upgrades are bought separately per vehicle. There is deliberately no fuel
upgrade: fuel stays the same for every car, so getting further comes from
driving better and from the upgrades.

**Upgrades make stages quicker.** `npm run stages` times a scripted driver over
the first 500 m of every map with all upgrades at each level, and each upgrade
on its own. Current results, seconds (DNF: the driver crashed on every try):

| | Level 1 | 5 | 10 |
|---|---|---|---|
| Runabout, Green Meadows | 55.6 | 42.7 | 36.4 |
| Scrambler, Green Meadows | 54.2 | 43.8 | 39.1 |
| Hauler, Green Meadows | 55.3 | 42.6 | 35.1 |
| Runabout, Crater Fields | DNF | 53.4 | 42.9 |
| Hauler, Frost Pass | 61.4 | 46.9 | 37.7 |

Times fall at nearly every level; the engine does the most on its own, and
tyres, suspension and the fourth upgrade add smaller gains that matter more on
steep and rough ground. `tests/stages.test.ts` checks the trend for every
vehicle.

### Coins and prices

- Prices rise with each level, roughly 50% more than the level before. An
  early level costs about one or two runs of coins; the last levels take many
  runs. First proposal: level 2 costs 300 coins and level 10 about 7,700,
  about 22,000 coins to max one upgrade.
- New vehicles and new environments are also bought with coins.
- Pace is checked by an economy simulation, `npm run economy`: a scripted
  driver plays Green Meadows with the Runabout and buys the cheapest upgrade
  after each run. It almost never crashes, so it is much faster than a child.
  Current result: first upgrades after one run, fully upgraded after about
  60 runs or **2.4 hours** of play (it crashes on some jumps). Children should take
  several times longer.
- What sets the pace: coins are worth 5 each up to 500 m, 10 up to 1,500 m
  and 15 beyond; the distance bonus is 15 coins per new 100 m; fuel cans get
  further apart (150 m more each time plus 85 m), so a faster, upgraded car
  gets further on each tank.

All prices and upgrade ranges live in `src/data/` and are tuned by playtest.

### Cloud backups

Each device can keep a backup of its whole progress (coins, upgrades, unlocks, records,
highscores, ghosts, colours and settings) in a free Firebase Realtime Database
(`src/save/backup.ts`; the address is `CLOUD_DB_URL` in `src/save/cloud.ts`). Nothing is synced or
merged: each device has its own backup, and you choose which one to load.

In Settings, **Säkerhetskopior i molnet**: the first device taps **Starta** and gets a code
(12 random characters); other devices tap **Använd kod från en annan enhet**. Each device
gets a name you can change ("iPad Alva"). A device backs up shortly after every run or
purchase, when the game goes to the background, and with **Spara nu**.

**Läs in framsteg…** lists every device's backup under the code: name, time, coins,
Klurbanor done and best distance. **Läs in** (confirmed with **Ersätt mina framsteg**)
replaces this device's progress with that backup and restarts the game. The device keeps its
own name and backup slot, so loading never overwrites the backup it came from. This also
brings progress back after the home-screen icon was removed (which deletes the app's storage
on iPhone and iPad): add the icon again, type the code, and load the old backup.

**Återskapa framsteg** (Settings, only with Testläge on) gives back roughly what was lost
before backups existed: coins to add, how many Klurbanor were done (from the first), a
minimum upgrade level for every vehicle already owned (one bought later starts without upgrades), and unlocking every vehicle and map. It only adds,
never takes anything away (`src/save/restore.ts`).

Database rules (Firebase console, Realtime Database, Rules):

```json
{ "rules": { "backups": { "$code": { ".read": true, ".write": true } } } }
```

The code is the only key to a family's backups, and the whole list cannot be read. (An
older merge-sync, `CloudSync` in `src/save/cloud.ts`, is kept in the code but no longer
shown.)

### Menus and buying

The home screen shows what you are about to drive: the vehicle (tap for **Garaget**: vehicles,
upgrades and parts), the track and mode (tap for **Banor**), who plays, and a big **Kör!**.
Everything else is a tile: Dagens utmaning, Uppdrag, Tävling, Duell, Utstyrsel, Topplista, and
Trimning in test mode; settings are behind ⚙. Each sub-menu has ‹ Hem and its own Kör button.
Every purchase (vehicle, track, upgrade level, part) asks first in a box showing the price and
what is left after; its Köp button only works after a short moment, so a quick double tap
never buys by mistake.

### Landscape while driving

The installed app asks for landscape, and during a run the browser is asked to lock it where it
can (Android). iPhone and iPad do not let a web page lock rotation, so there, if the device is
turned to portrait during a run, the game turns itself back (the page is rotated with CSS and
touches are mapped to match), staying exactly as it was in the last landscape position
(`src/ui/landscape.ts`). The menus are not locked: there the "turn the device" prompt shows.

### Pause, ghosts setting and updates

- **Pause:** the ❚❚ button during a run (or leaving the app, e.g. a call) pauses: nothing moves,
  the engine goes quiet, and the menu offers Fortsätt (go on) or Avsluta åket (end the run).
- **Set pieces:** from 250 m on, most 300 m stretches of every map hold one set piece, placed by
  the map's seed (the same every run): a double jump with logs at the lips, a wooden table-top
  bridge, a row of whoops (five quick rollers), or a steep wall up to a plateau. Plain kickers are
  left out inside them (code: `src/sim/terrain.ts`).
- **Own paint colour:** every player's vehicle is painted in their name colour while they drive,
  on their ghosts, and in the vehicle pictures on their turn screen.
- **Time of day and weather (daily challenge only):** the date picks day, dusk or night (with
  headlight glow) and sometimes rain, snow or fog, matched to the map (no rain on the moon, no snow
  in the desert). Rain and snow make the ground slippery (82 % and 72 % of the map's grip), and the
  garage shows it ("Regn, halt"). Other runs are always clear daylight (code: `src/data/weather.ts`).
- **Spöken (settings):** race all ghosts, only records, or none.
- **Updates:** a home-screen app can stay open for days. The game checks `version.json` every few
  minutes and, outside a run, shows "Ny version finns · tryck för att uppdatera".
- **Rotate prompt:** shown only in the menus, never over a run in progress.
- **iPad screen size:** home-screen apps on iOS/iPadOS 26 can report a viewport about a status bar
  shorter than the window (WebKit bug 301108), leaving a strip at the bottom; the game then sizes
  itself from the large viewport instead (`src/ui/viewport.ts`). The settings screen shows what the
  device reports (window, screen, safe areas, home-screen app or browser) to help with layout
  problems.

## Develop

```
npm install
npm run dev      # local server; open the printed Network URL on a phone on the same Wi-Fi
npm run check    # type-check and run the handling tests
npm run build    # production build in dist/
```

Controls: hold the right half of the screen for gas and the left half for
brake. On a keyboard use the arrow keys or A/D; R restarts a run, and Enter
starts one from the garage.

Progress (coins, upgrades, best distance) is saved in the browser on each
device. Clearing Safari's website data resets it.

### Test mode and Trimning (the tuning sandbox)

Turn on **Test mode** in Settings (or add `?tune` to the address, for example
`…/Hill-Climb/?tune`). It changes nothing in the normal game: picking a vehicle in Garaget and
pressing Kör always drives the family's own vehicle with its own upgrades, and only owned
vehicles and tracks can be picked. It only adds a **Trimning** tile to the home screen
(`src/ui/tuning.ts`, `src/game/sandbox.ts`):

- Pick **any vehicle, track and mode**, owned or not.
- **Upgrade sliders** (level 1 to 10) with Grund / Familjens / Max presets; the handling values
  below follow them live.
- **Handling values**, grouped (Motor, Hjul och fjädring, Kaross, I luften), each with a short
  description. Moving one makes it an **Egen inställning** (custom): it replaces what the levels
  give for that value, is marked in orange with what the levels would give, and "Tillbaka till
  uppgraderingarna" drops all custom values. Wheel values keep each vehicle's front/back difference.
- **Alla fordon**: a percentage per value applied on top of every vehicle (100 % = unchanged).
- **Kopiera värden** gives the vehicle's final values as JSON for `src/data/vehicles.ts`.

**Provkör** starts a test drive. Test drives never count: no coins, records, highscores,
ghosts, missions or stars, and the results screen says so ("Testkörning: räknas inte"). The
sandbox's settings stay in that browser only.

## Play on a phone

Every push to `main` is checked, built and published to GitHub Pages by
`.github/workflows/deploy.yml`. In Safari, open the Pages address and use
Share, then "Add to Home Screen": it then opens full-screen like an app, with
its own icon, and works offline after the first visit. New versions arrive
the next time it is opened with a connection.

**Settings** (in the garage): sound on/off and volume, pedals swapped (gas on
the left), and resetting all progress. All sound is synthesised in the game;
there are no audio files. Each vehicle has its own engine; the Scrambler is a
single-cylinder two-stroke built from exhaust pulses, with pops and bangs when
the gas is let go at high revs, the Hauler a rumbling cross-plane V8 and the Runabout a buzzy inline four, all built the same way.

**Gears.** Every vehicle has a gearbox (Runabout 4, Scrambler 5, Hauler 4), mostly for sound
and feel: the engine note climbs through each gear and drops on the shift, with a clunk and
each vehicle's own shift sound (the Runabout's turbo blow-off, the Scrambler's exhaust crack,
the Hauler's deep blat). Held flat out in the air, it bounces off the rev limiter. On screen, a
rev gauge shows the gear, which pops on a shift; the exhaust spits flame and the rider rocks
back. The only effect on driving is a brief, partial torque cut while shifting (0.08 to 0.25 s),
which costs about 1% on stage times. Shifts are decided from smoothed wheel speed, never in the
air, and at least 0.7 s apart, so the box does not hunt over bumps.
