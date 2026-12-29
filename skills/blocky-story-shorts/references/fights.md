# Fights

## The eight rules

1. **A real place, with clear space to fight in.** Sky, landmark, mirror floor and weather on every fight: read `references/environments.md`. Keep about 6 units around the fighters free, and give them clothes that contrast with each other and with the background.
2. **Long, calm takes.** The main view is `home`: whole bodies, low camera, 5 to 8 moves (3 to 5 seconds) without a cut, and a camera that only drifts. The smoothness of the best reference came from this, not from a high frame rate: our earlier fights changed the picture twice as much per frame because the camera was close and always moving.
3. **Burst, then hold.** 1 to 2.5 seconds of moves, then 0.6 to 1.3 seconds almost still on a strong pose. The hold is when the viewer understands what happened.
4. **Wind up, strike, stop, follow, and never park between moves.** Every attack has a visible wind-up of about 0.2 s, is fastest at contact, freezes for a few frames, then swings through into the next wind-up. Bodies keep drifting forward or back during an exchange (change `x` a little at every key), so the fight flows instead of ticking.
5. **Contact is real.** List every contact in `hits`. The engine then makes blades cross at one point and fists reach the body, and adds the spark, freeze, shake and sound there.
6. **Calm inside a take, a new angle between takes.** Go from `home` to something very different: tiny people under a landmark (`vista`), a low hero shot against the sky, locked blades close up, a face. Never two takes in a row from the same distance and side. Tilt slightly (`roll` up to 0.1). Whoever starts on the left stays there until they visibly pass the other.
7. **The world answers.** Water or dirt on a push-off, a slam on a landing, sparks that fall and bounce, and once per fight something breaks and stays broken. A hit never lights up the whole scene: a thin star for a few frames is enough.
8. **Hits have consequences.** After a good hit, show the reaction and hold it: stagger, fall, or a close-up of the scratch.

Each fight also needs a story: what each fighter wants, one change of advantage, and a clever ending that uses something set up earlier. No gore: a thin scratch is the limit.

## What the reference fight measured
A 15-second blocky sword duel, timed frame by frame:

| Thing | Measured |
|---|---|
| Moves per uncut take | 5 to 6 in the longest side view |
| Bursts | 1 to 2.5 s |
| Holds | 0.6 to 1.3 s: under the blade, in a deep lunge, on a scratched cheek |
| Impact flash | 2 to 3 frames, often with the camera suddenly close |
| Main view | side on, chest height or lower, weapons against the sky |
| Blur | only the fast thing, never the whole picture in a hold |

Copy the craft, never the reference's characters, outfits or exact sequence.

## The reference shot list: vary the camera like this
One fight of 12 to 15 seconds, in this order or shuffled. Each line is one take or half of one.

| Shot | `cams` | What happens |
|---|---|---|
| Behind the feet, low | `feet` | crouch, push off, dirt flies at the lens |
| Close side two-shot, slowly circling | `mid`, orbit 0.7 to 1.2 | 5 to 8 quick exchanges without a cut |
| Space between the bodies | `gap` | hands and blades cross right in front of the lens |
| Face, held | `face` with `track:true`, dist 6 | the reaction, 0.7 to 1.3 s |
| Low and wide, big sky | `low`, room 3 to 4.5 | rolls, leaps over, passes, slides |
| Over the shoulder | `over`, side 2.5 to 3.3 | the attack comes at the viewer |
| Very close clash | `clash`, dist 7 to 9 | sparks fill the picture |
| Pull out to a deep lunge | `clash` then `low` with `blend:.18` | `lungeDeep` against `brace`, held |
| Lying on the ground looking up | `launch` | thrown into the sky (`star`), tumbles, dives at the lens (`dive`) |
| Weapon hand, held | `hand` | before or after the big hit |

Tilt with `roll` between -0.1 and 0.1 and change its sign from take to take. Orbit instead of cutting.
Equal fighters: write one key list and mirror it (negate x, z and turn) so both make the same move at once. Keep each 2.2 or more from the middle, or their heads touch.
Against a giant: frame with `low`, never `under`, and check that the huge weapon does not cross the lens.
Dark arenas: raise the exposure (`ARENA('night',{exp:1.5})`) or small fighters vanish.

## Camera angles from the second reference (a long rainy duel)
About 50 shots in 112 seconds. Exchanges stay in long wide views; the variety comes from the shots between them.

| Angle | How | Use it for |
|---|---|---|
| Whole bodies, low, drifting slowly | `home`, `yaw` -.15 to .15, `orbit` up to .3, `max` 10 | every exchange |
| Tiny people, huge landmark | `vista`, `from:[2,1.6,44]`, `ly` 10 | opening, face-off, ending |
| Low hero, sky behind | `spot`, camera y about 1, look y about 5, fov 46 | a fighter raises the weapon |
| Moon right behind a fighter | `home` or `vista` with `sky:{moon:[x,.42,1.1]}` | special move, decision |
| Locked blades, both faces | `mid`, dist 11, h 3, small `roll` | talking under pressure |
| Following a throw | `spot` that travels, joined with `blend:.3` | crash through something |
| Face, slow push in | `face`, held | fear, a clue, a decision |
| Over the shoulder down a long row | `over` | the rival far away |
| Silhouettes on lit windows, dark front | dark people, bright wall behind | a mystery beat |
| Very wide from the side of a building | `vista` from high and far | falls, climbs, scale |

Never close in just because a hit is big. Use the star, the pause and the sound instead.

## Beat templates (seconds inside the take)

**Rush and three clashes (4.3):** hold low 0.4 > push off 0.7 > run > high cut blocked 1.5 > low cut blocked 2.2 > side cut blocked 2.7 > counter sweep, bend under 3.3 > hold 1.0

**Kick and flip over (3.6):** kick 0.6 > stagger > big wind-up 1.2 to 1.6 > she crouches, flips over the cut 1.7 to 2.5 > slam landing > hold 1.0

**The cut nobody saw (3):** dash > huge clash, camera close 0.8 > step apart > pass each other 1.6 > face close-up, scratch, hold 1.0

**Fist combo (4.6):** punch blocked 0.95 > body blow 1.6 > stagger > crouch 2.35 > uppercut 2.75 > flies, lands 3.5 > hold 1.0

**Small against big:** give the big one slow wind-ups of 0.5 s or more, and let the small one win by dodging and using the big one's own swing.

## Timing
- 0.2 to 0.3 s wind-up for quick moves, 0.35 to 0.5 s for heavy ones. Hold the wind-up a moment before a heavy one.
- 0.2 to 0.35 s from wind-up to contact. 0.45 to 0.7 s between hits.
- Reaction key 0.15 to 0.25 s after contact with `e:'out'`.
- The defender starts blocking 0.2 s before contact, not at contact.
- Vary the height of the attacks: high, low, side, kick, air. Two the same in a row looks looped.
- One big hit (`pow` 1.4 or more) per take at most. If everything is huge, nothing is.

## Distances between the two x values
Blades 4 to 5.5 at contact. Fists 2.4 to 3.2. Kicks 2.6 to 3.4. To pass each other, use a z of 1.5 for one of them, or jump with y 6 or more.
