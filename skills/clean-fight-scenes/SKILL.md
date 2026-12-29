---
name: clean-fight-scenes
description: Choreograph, animate and check clean, smooth, high-quality fight scenes for blocky 3D story Shorts (vertical 9:16). Use this for ANY scene with fighting or action in an animated video - sword duels, punches, kicks, boxing, boss battles, chases that end in a hit, dodges, clashes, final fights - even when the user only says "make the next part", "add a battle" or "make the action better" and never says "fight scene". Use it together with blocky-story-shorts whenever a story in that style contains a fight.
---

# Clean fight scenes

A viewer on a phone has to know who hit whom, with what, without rewinding. Fights get messy when the camera cuts every second, weapons never touch, and everything is blurred. This skill fixes that with a fight engine (`assets/project/src/fight.js`), rules measured from a very clean blocky duel, and a checker that finds the usual mistakes.

## Start

- **In a blocky-story-shorts project** (or an older one): `bash scripts/install.sh <project folder>` adds or updates `fight.js`, `env.js`, `hero.js`, `cine.js`, the motion blur, and the checkers. Your story and characters are not touched.
- **No project yet:** `bash scripts/new_fight.sh <folder> [gate|harbor|duel|brawl]` makes a complete one with a working example fight (`gate` is the best model for look, light, heroes and tension), then follow "Steps" from 3.

If blocky-story-shorts is available, it still owns the story, voices, captions and final render. This skill owns every shot in which somebody attacks, blocks, dodges or falls.

## The eight rules

1. **A real place, with clear space to fight in.** Sky, landmark, mirror floor and weather on every fight: read `references/cinematic.md` first (light, detailed heroes, tension), then `references/environments.md`. Keep about 6 units around the fighters free, and give them clothes that contrast with each other and with the background.
2. **Long, calm takes.** The main view is `home`: whole bodies, low camera, 5 to 8 moves (3 to 5 seconds) without a cut, and a camera that only drifts. The smoothness of the best reference came from this, not from a high frame rate: our earlier fights changed the picture twice as much per frame because the camera was close and always moving.
3. **Burst, then hold.** 1 to 2.5 seconds of moves, then 0.6 to 1.3 seconds almost still on a strong pose. The hold is when the viewer understands what happened.
4. **Wind up, strike, stop, follow, and never park between moves.** Every attack has a visible wind-up of about 0.2 s, is fastest at contact, freezes for a few frames, then swings through into the next wind-up. Bodies keep drifting forward or back during an exchange (change `x` a little at every key), so the fight flows instead of ticking.
5. **Contact is real.** List every contact in `hits`. The engine then makes blades cross at one point and fists reach the body, and adds the spark, freeze, shake and sound there.
6. **Calm inside a take, a new angle between takes.** Go from `home` to something very different: tiny people under a landmark (`vista`), a low hero shot against the sky, locked blades close up, a face. Never two takes in a row from the same distance and side. Tilt slightly (`roll` up to 0.1). Whoever starts on the left stays there until they visibly pass the other.
7. **The world answers.** Water or dirt on a push-off, a slam on a landing, sparks that fall and bounce, and once per fight something breaks and stays broken. A hit never lights up the whole scene: a thin star for a few frames is enough.
8. **Hits have consequences.** After a good hit, show the reaction and hold it: stagger, fall, or a close-up of the scratch.

Each fight also needs a story: what each fighter wants, one change of advantage, and a clever ending that uses something set up earlier. No gore: a thin scratch is the limit.

## Steps

1. Write the fight as beats in plain words: who attacks, how, the answer, where the hold is. Use the templates in `references/choreography.md`.
2. Group beats into takes and match each to spoken words. Leave the biggest hit in a gap between sentences.
3. Write each take with `fightShot`. Read `references/api.md` first, and copy the nearest example in `assets/examples/`.
4. `tools/build.sh`, then `node tools/fight_check.mjs` and `node tools/jump_check.mjs`. Fix every line marked FIX. A `jump` is a body or camera that teleports for one frame: split the shot or give the move more time. "Leaves the picture" is fine when somebody is knocked or thrown out on purpose.
5. `tools/strip.sh <shot> 36` makes one picture of 36 moments. Look at it. For each hit check wind-up, contact and reaction. For each hold check that both bodies and the important face are visible, and that no weapon or arm covers the lens. The checker cannot see blocked views, so this step matters.
6. Set `"fps": 60` in `project.json` for smoother motion (rendering takes about twice as long; allow roughly one minute per second of fight at 60 fps on 4 processors, so run it in the background and check a `preview` first). Run `python3 tools/motion_check.py preview.mp4` on the preview: motion above 16 means the camera is too close or too busy, flicker above 2 means hits are too bright. Render with `tools/make_video.sh`, then look at frames from the finished file.

You cannot hear the result, so give the user the times of the main hits to listen to.
