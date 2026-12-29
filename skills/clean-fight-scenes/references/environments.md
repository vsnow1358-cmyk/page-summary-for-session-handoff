# Environments

The user asked for the place to get the same care as the fight, every time. A flat field with a plain sky is the mistake to avoid: it made earlier fights look cheap however good the moves were.

## Four layers in every fight and every important story shot
1. **Sky and ridges:** clouds with light behind them, a moon or sun placed on purpose, two to four misty mountain layers.
2. **One landmark** the viewer remembers (lighthouse, clock tower, giant broken ring) and buildings or rocks around it, with small warm lights against a cold world, or the reverse.
3. **The floor:** wet stone, ice or tiles that mirror the lights. The mirror does half the work.
4. **The air:** rain in several depths, snow, leaves, embers. Hair and scarves show the same wind.

Then three habits:
- **The world takes part.** At least once per fight something breaks, falls or is used (crates, a roof, a bridge), and the damage stays.
- **The place changes.** Weather, time of day or location moves on when the story turns: rain stops and the moon comes out, the fight reaches the roof.
- **Keep about 6 units around the fighters clear, and keep faces readable.** Clothes must stand out from the background. Dark blue on a night sky disappears.

## Code (`import * as E from './env.js'`)
```
const st=S(...E.air('storm'));                 // light and fog: moon storm sunset day cave
const pl=E.PLACE.harbor(st,{air:'storm'});     // a whole place in one line
```
| `E.PLACE.` | What | Useful options |
|---|---|---|
| `harbor` | wet pier, village, boat, lighthouse with turning beam | `lx` (landmark left/right), `bx` boat, `beam` angle, `lamps:[x...]` |
| `rooftops` | tiled roof, sleeping city, clock tower | `lx`, `chimneys:[x...]` |
| `peaks` | ice, watch fires, giant split peak, blowing snow | `lx`, `fires:[x...]` |
| `ruins` | desert, giant broken stone ring, pillars | `lx` |

All take `air`, `seed`, `sky:{moon:[left-right -1..1, height 0..1, size]}`, `ridges:{h,seed,layers}`, `floor`, `rain`, `drift`. Choose `lx` so the landmark is in the picture but not behind a face.

Building blocks for new places: `sky ridges house village lantern lighthouse boat wetFloor rain drift smash crates`. Do not reuse a ready place for a story that needs its own: build a new landmark from `box cyl cone` in `core.js` and put it between the same layers.

Breaking things:
```
const sm=E.smash({parts:E.crates(-8,-.6),t0:.98,from:[-5,2.6,.3],pow:1.1});st.add(sm);st.kick(.98,.25);
```
`parts` is a list of `[w,h,d,x,y,z,material]`, `t0` the moment, `from` the point the force comes from. Pieces bounce and stay.

A wet floor draws the scene twice, so use it where it is seen. Never set a canvas `filter` while painting many strokes: it once cost over a minute per scene.
