# fight.js

```js
import {fightShot,arena,ARENA,blade,scabbard,club} from './fight.js';
fightShot('spoken words', (S,len,sec) => { const st=S('day',ARENA('meadow')); return {
  st, arena:arena('meadow'), a:hero(), b:rival(),       // Person objects, new ones in every shot
  wa:blade(), wb:club(), wb2:scabbard(),                // weapons; leave out for bare hands; 2 = other hand
  xa:-2, xb:3,                                          // where they stand along the fight line
  A:[[0,'guard'],[.5,'windHigh',{x:-1}],[.75,'cutDown',{x:0}],[1,'guard',{e:'out'}]],
  B:[[0,'guard'],[.55,'guard'],[.75,'blockHigh']],
  cams:[[0,'duel',{yaw:.3,orbit:-.3}]],
  update:(t,u,F)=>{}                                    // faces, extras: a.face('yell')
}}, { hits:[{t:.75,by:'a',type:'clash',pow:1.2}], fx:[[.3,'push','a']] });
```
The phrase works as in `shot()`: spoken words, or a number of seconds. `t` in `hits` and `fx` can be a word spoken in the shot. `sec('word')` gives its time for keys. For a silent clip use numbers and `start({end:11})`.

**Keys** `[seconds,'pose',{...}]`. x and z stay until changed; y does not. Options: `x`, `z`, `y` (height, feet stay on the floor at 0), `arc` (hop on the way), `turn` (extra spin), `pitch` (6.283 = front flip), `e` ease, or any pose value. Strikes ease themselves so they are fastest at contact; use `e:'out'` for recoveries and reactions, `'snap'` for sudden dodges, `'linear'` in the middle of a run. Repeat a pose with a later time to hold it.

**Poses**
- Ready: stand guard low run
- Weapon: windHigh>cutDown, windSide>cutSide or sweep (flat, over a limbo), windLow>cutUp, windStab>stab, follow
- Hands and feet: windPunch>punch, jab (other hand), low>uppercut, kick
- Defence: blockHigh blockSide cover limbo duck
- Hurt: hurtHead hurtBody knock (in the air) down kneel
- Air: jump tuck airCut land star (thrown, arms wide) dive lift (the one who throws)
- Big shapes: spinCut (with `turn`) lungeDeep brace crouchWide roundKick

New pose: `POSES.name={...}`. Vectors are [out, up, forward]; see the top of `fight.js`.

**hits** `{t, by:'a'|'b', type, part, pow, stop, mark, at, off, offB}`
type `clash` (weapons meet), `blade` (weapon reaches the body), `fist`, `foot`. part `head`, `body`, `guard` (blocked). `pow` 0.8 to 1.6. `mark:1` leaves a scratch on the cheek. `offB:1` blocks with the other hand's weapon. A fist or foot hit slides the attacker slightly so it lands. Sounds are added automatically.

**fx** `[t,'push'|'slam','a'|'b',{pow,n,cols}]` dirt behind a push-off, or all round a landing.

**cams** `[from,'kind',{...}]`

| kind | use | options |
|---|---|---|
| home | the main view: whole bodies at one distance for the whole take, low, soft follow | yaw, orbit, room, max (widest), h, lift, side |
| vista | tiny people, huge place | from [x,y,z], to, lx, ly (look height), fov |
| duel | main side view, fits both | yaw, orbit, room (wider), zoom (under 1 is closer), up, lift |
| low / high | jumps, big swings / crowds | same |
| clash | close on the nearest hit, start .1 s before it | yaw, dist |
| feet | behind the legs before a push-off | on, dist, side |
| over | over a shoulder | on, dist, side, h |
| face | reaction, held | on, a (angle), dist, hy, track |
| sky | follow somebody thrown up | on, dist |
| spot | exact place, for a hold | from, to, look, lookTo |
| mid | close two-shot, chest up, stays with both | yaw, orbit, dist (9), h |
| gap | hands and weapons between the bodies | yaw, orbit, dist |
| under | face low in the picture, blade passing over | on, dist, fwd, up |
| hand | the weapon hand | on, dist, fwd |
| launch | from the ground up at somebody thrown | on, x, z (place it clear of weapons) |

Every kind takes `roll` (tilt). `blend:.3` glides into a camera instead of cutting. `clash` glides between hits by itself. `flip:1` mirrors a side view.

**arena** `meadow` `sand` `snow` `night` `storm` `dusk`, option `deck:true` = no ground, for a tower top or bridge you add yourself; other options `n` (grass blades), `r`, `tall`, `grass:1`. Any other set works if the middle is clear: add it with `st.add` and leave `arena` out.

**Timing with speech**: `'last words +1.5'` starts a shot 1.5 s after those words end. A line `PAUSE: 6` in `script.txt` leaves six silent seconds for the fight.

**A lasting scratch** in a later shot: `import {cutMark}`, then `const c=cutMark();c.visible=true;b.head.add(c)`.

**Motion blur** is automatic: several exposures in fast moments, one in holds. `blur:1` in the spec turns it off, `shutter` sets its length.

**If it looks wrong**
- Blade covers the lens: change the weapon hand with `handA:1`, mirror with `flip`, or use `spot`.
- Bodies hide each other: more distance at that key, or a smaller yaw.
- Hit misses: see the distances in `choreography.md`.

**scarfA / scarfB** `{col,len,w}` gives a fighter two cloth ends that follow every move. One per fight is enough.
**Trails** appear by themselves on the fast part of a swing, in the blade's `glow` colour.
