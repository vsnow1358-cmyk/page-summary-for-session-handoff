# The cinematic look (default for every new fight and important story shot)

The user compared our work with a reference and asked for the same quality. What was missing was never the moves alone: it was light, detail and tension. `hero.js` and `cine.js` close most of that gap. Copy the craft of a reference, never its people, outfits, place or exact sequence. Invent new heroes for every story and make them look unlike the reference's.

Working model: `assets/examples/gate.js`. Copy it.

## Light first
```
import * as C from './cine.js';
const st=S(...C.film('rain'));                 // rain moon fire dawn: light, fog, reflections, contrast, two glows
const pl=C.SCENE.harbor(st,{air:'rain'});      // sky, mountains, tiled halls, lamps, glittering floor, rain, and a camera-side fill
```
- Mostly dark, with two to four strong warm lights (windows, lamps) and one cold light from behind. If a still looks like a toy, it is too bright and too even.
- New place without `SCENE`: add `C.clouds(k)`, `C.mountains(k)`, `C.water(st,{rain:true})`, `C.hall({w,h,d})`, `C.lamp()` and call `C.fill(st,k)`, or faces go black. Put `st.light(0xffa050,34,x,y,z,18)` at each lamp.
- `SCENE.harbor` options: `hx` hall x, `lx` lighthouse x, `lamps:[[x,z]..]`, `sky:{moon:[x,height,size]}`, `mountains:{h,peaks:[[x,height,width]..]}`, `rain`, `floor`. Keep one warm light behind each close-up.

## Heroes
`new Hero({...})` works everywhere `Person` does, and has strand hair, drawn eyes, fists, bending knees, and coat and hair that swing with movement.
Keys: `skin coat trim shirt sleeve belt legs boots`, `hair:'tail'|'mane'|'windy'`, `hairColor eye`, `lashes heavy scar beard fur scarf collar strap pads buttons gloves badge`, `scale long seed`.
Give each hero one bold colour, one shape nobody else has (huge pads, long tail, wide coat) and hair that contrasts with the night. Use `collar:0` in face close-ups: the collar can cut into the picture.

## Tension
Slow, slow, sudden. The example spends 4 of its 12 seconds before the first hit: a slow walk from behind, a still low shot of the enemy whose eyes narrow, then the attack. After the long take comes one quiet face, then the biggest clash. Hit after hit without this feels cheap.

## Sword light
Trails are a thin edge and a few hairlines. For one big moment per fight, `C.lines({t0,at:[x,y,z],n:11,len:15})` draws a storm of thin crossing cuts. Water splashes: `fx:[[t,'slam','a',{cols:[0x9fb6d8,0xd4e2f6],n:90,size:.32}]]`.

## Sound
`"rain":[[0,9.8]]` in `project.json` adds rain between those seconds.

## Check
Look at a close-up of every hero at 540x960 before rendering: forehead, hairline, collar and shoulders show faults first. Then put a few finished frames beside the reference and list honestly what still differs.
Rendering is slower than the simple look, so always run it in the background. Keep `Person` and `env.js` for crowds and small quick scenes.

## Second working model: a whole story in this look

`assets/examples/lantern-kit.js` (characters and places) and `assets/examples/lantern-story.js` (43 shots, 94 s). Read the parts you need; design new people and places for each story.

| Piece | Where | Use |
|---|---|---|
| `scene(phrase, build, opt)` | kit | fightShot plus faces: `fa`/`fb` moods (or a function of time) and `talk:{a:'NAME'}` so a mouth moves only on that speaker's words |
| `lamps`, `strings`, `threads` | kit | hundreds of paper lanterns in one draw, ropes that snap (`fall`), lights that dim (`lit`) |
| `temple`, `hallIn`, `roof`, `valley`, `lane` | kit | five big places; `valley` has 2,400 lights and a `wave` that puts them out |
| `scraps`, `shaft`, `fall` | kit | flying paper or wood, soft light shafts, a waterfall |
| `hair:'bob'`, `hair:'bald'`, `hairTip`, `browW` | hero.js | chin-length bob, no hair, second hair colour, thicker brows |

Lessons from it:
- Hero hair is lit blue by the night sky. Start from a near-black colour or it turns bright blue.
- Leave `PAUSE:` lines of 4 to 6 s in the script for fights, and pin those shots with `'last words +0.4'`.
- A camera behind the heroes must be high (y 5 or more) if enemies stand in front of them.
- Hide a twist object completely until its reveal; even a small visible part gives it away.
- Run `fight_check.mjs` one shot at a time on a long film (`node tools/fight_check.mjs 27`), several in parallel.

## Third working model: a four-part series

`assets/examples/tower/` holds *The Tower Is Upside Down*: `kit.js` (people, weapons, worlds), `dark.js` (the villain and part-specific props), `lan.js` (helpers they use), `look.js` (a character and place lookbook), and the script and finished shots of every part. To reuse it, copy `kit.js`, `dark.js` and `lan.js` into `src/` and import what you need. Borrow the methods; design new people and places for each story.

| Piece | File | Use |
|---|---|---|
| `kid`, `limp` | kit | a small child who walks, holds a lamp, limps |
| `line`, `handPos` | kit | a rope or chain between two moving points (rope swings, pulls) |
| `door` | kit | a great double door with a number, `open(t)` and light in the gap |
| `sea`, `floes`, `cracks`, `splash`, `aurora`, `ship` | kit | a frozen sea that breaks during the fight |
| `library`, `grove`, `storm`, `shaftIn`, `bottom` | kit | burning library, giant mushrooms, storm city, endless shaft, dirt wall |
| `frost`, `keeper`, `beast`, `ringer` | kit | four giant guardians with different shapes |
| `breath`, `eyes`, `spin` | kit | cold breath, eyes opening in the dark, a picture that turns over |
| `dark`, `pool`, `shade`, `taint` | dark | reaching tar arms, a spreading pool, a shadow copy of anybody, a person slowly taken over |
| `bolt`, `roof4`, `meadow4`, `sign` | dark | lightning, a wet rooftop above a city, a sunrise field, a hand-lettered sign |

Lessons from it:
- One clean duel beats a crowd. The first rooftop fight had a bell, tar arms and extra shadows in frame and could not be read; removing them fixed it.
- A dark scene needs glows and lights behind the fighters, not a brighter exposure.
- In face shots, check that raised arms and weapons do not cover the face.
- `C.water` takes `map`, `still` and `flow` for ice or other floors. Bodies may go below the floor (`y` under 0) in a fight shot when a key asks for it, for example somebody bursting out of water.
