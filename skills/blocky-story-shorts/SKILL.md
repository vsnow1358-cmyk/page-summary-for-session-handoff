---
name: blocky-story-shorts
description: Make vertical YouTube Shorts / TikToks / Reels in the blocky 3D toy-avatar story style (square game-avatar people with printed faces and glossy chunky hair, fast first-person narration, one-word captions, a high-concept world with a huge twist and a looping last line). Covers story idea, script, voices, 3D animation in code, captions, music, sound effects and the finished MP4. Use whenever the user asks for a story short, an animated story video, a new part or episode, a "Roblox-style" or blocky animation, a "video like Keep Running", or wants a script, character or scene in this style, even if they don't name the skill.
---

# Blocky story Shorts

Makes a finished 1080x1920 MP4: script, voices, animation, captions and sound. Everything is drawn by code (three.js in headless Chromium), so characters stay identical in every shot and there is no per-clip video cost.

The style was measured from a reference Short. What makes it work, in order of importance:
1. **A world with one cruel rule**, stated in the first sentence, and a last line that changes what that rule meant.
2. **Speed.** About 250 to 270 words a minute, a new shot every 1.2 to 1.8 seconds, each shot showing exactly the words being said.
3. **The camera and the people never stop moving.**
4. **Blocky toy people in rich, moody, detailed sets.** The contrast is the look.

## Read these when you reach the step
- `references/story.md`: before writing ideas or a script
- `references/style.md`: before planning shots or designing characters
- `references/engine.md`: before writing `story.js`; lists every person, pose, face, set, prop, effect and sound
- `references/cinematic.md`: the default look for main characters, places and light (`hero.js`, `cine.js`). Read it before designing anybody
- `references/environments.md`: before planning any place, in fights or not. Every main location gets sky, landmark, floor and weather from `env.js`
- `references/fights.md` and `references/fight-api.md`: whenever anybody attacks, blocks, dodges or falls in a fight. Make every such shot with `fightShot` from `fight.js`, not plain `shot`, because it gives real contact, holds, motion blur and a camera that shows both fighters. After building, run `node tools/fight_check.mjs` and look at `tools/strip.sh <shot>`. If the clean-fight-scenes skill is available, read it too. Vary the camera with the shot list in `fights.md`, then run `node tools/fight_check.mjs` and `node tools/jump_check.mjs` and fix every FIX line. Check the preview with `python3 tools/motion_check.py preview.mp4`.

## Steps

**1. Idea.** If the user has no story yet, offer 5 (hook sentence, rule, twist, last line). They pick one and the number of parts. If they gave a story or say to just make it, skip ahead.

**2. Script.** Write it with `references/story.md`. Show the user the script with title, cast and planted clues, and get a yes before spending voice credits, unless they asked for the whole video in one go.

**3. Project.** `bash <this skill>/scripts/new_project.sh <new folder>`. It contains a small working demo; replace `script.txt`, the settings in `project.json` and all of `src/story.js`. Run every command below from inside the project folder.
`script.txt` has one `SPEAKER: words` line per voice clip. Start a new line whenever the speaker changes. Long narration can be split into 60 to 120 word lines. A line `PAUSE: 6` leaves six silent seconds after the line before it: use one for each big fight, so nobody talks over the best moves.

**4. Voices** (ElevenLabs connector). One `creative_generate_speech` call per script line with `eleven_v4`, `generations_count: 1`. Pick voices with `creative_list_voices` or the table below. It costs roughly half a credit per character, so check `account_get_usage` first and tell the user the estimate for a full script. Poll `creative_get_flow_run_status`, then:
```
python3 tools/collect.py <generation ids in script order>
python3 tools/words.py voice clips.json
```
This cuts dead air, speeds speech up gently towards `wpm`, and writes `voice.wav` and `words.json`.
If it prints a WARNING about speech that no word covers, a spoken word is about to be cut out: correct the `start`/`end` of the words near that time in clips.json and run it again. Voice services sometimes return a zero-length or badly late time for a short word.

No connector, or the user wants to see pictures first? `python3 tools/words.py estimate` guesses the timing so animation can start. Shots are pinned to words, so they re-time themselves when the real voice arrives. Tell the user the video is silent until voices exist.

**5. Shots.** Write `src/story.js`. Plan one shot per phrase first (words, what we see, size, camera move, sound), then code it. Then loop until it is good:
```
tools/build.sh                        # also lists shots that are too long or too short
tools/stills.sh all                   # check/sheet1.jpg ...: three moments of every shot
tools/stills.sh 7 .05,.15,.25,.35,.45,.55,.65,.75,.9     # study the motion inside one shot
```
Open the sheets and look at them. For each shot ask: would a muted viewer understand this phrase from the picture? Is the subject big, centred, lit, and clear of the caption band (68 to 73% down)? Is anything cut through, floating or hidden behind a prop? Fix and repeat. `tools/build.sh lookbook` then `tools/stills.sh all .6` shows every hair, outfit, face, mood, set and prop; rebuild with `tools/build.sh` afterwards.

**6. Preview.** `tools/make_video.sh preview` (half size, quick). Look at frames pulled from it, especially the first second, each action beat, and the ending.

**7. Final.** `tools/make_video.sh`. Makes `out.mp4` (1080x1920) and `out_small.mp4` (720p for phones and chat). On 4 cores the simple look takes roughly 10 to 15 minutes for a 2:40 video. The cinematic look at 60 fps takes about an hour per minute of video, so run it in the background with the longest time limit, one part per job. Do not queue one job behind another, because waiting uses up the limit. If interrupted, run it again and it continues; then check that `out_small.mp4` is as long as `out.mp4`. Never rebuild or edit a project while it is rendering. It ends with a check of size, length, black or frozen parts and loudness. Fix every line that says FIX.

**8. Deliver.** Send both files, a title, a caption with hashtags, and a description. You cannot hear the audio: say so, and give the user the "LISTEN TO" list that was printed, plus any name that may be mispronounced.

## Defaults the user has already chosen
- 9:16, 1080x1920, under 3 minutes. Parts end with "Follow for part X"; a finale ends with "The end" unless the last line is a loop line.
- Big twists, cliffhangers and strong fights, with lots of clear movement. Simple words.
- Always original: new names, world, outfits and monster each time. Never reuse the reference video's plot, its striped hero, its hammer kids or its one-eyed creature, and never show game logos or real brands.
- Speed: `wpm` 255 matches the first reference. The latest cinematic series used 175 with `PAUSE:` gaps for the fights, about 55 to 65 seconds a part; use that for stories with big fights.
- Draw everything with code and use ElevenLabs for voices only. No AI images or AI video unless the user asks.
- 60 fps, the cinematic look, and a rich environment every time. Work on the script together with the user before spending voice credits.

| Role | Voice ID |
|---|---|
| Young energetic narrator | TX3LPaxmHKxFdv7VOQHJ |
| Second narrator | b3tuFWghbXYRa9Cs9MJf |
| Best friend | bIHbv24MWmeRgasZH58o |
| Old man | pqHfZKP75CvOlQylNhV4 |
| King, deep authority | JBFqnCBsd6RMkjVDRZzb |
| Whisper or monster | N2lVS1w4EtoT3dr4eOWO |
| Stern older woman | pFZP5JQG7iQjIQuC4Bku |
| Soft woman | EXAVITQu4vr4xnSDxMaL |
| Teenage heroine (Nia) | W3C2vBPukr5b5jvoXhPK |
| Small boy (Pim) | XjGYkUkzth8BPs29fmcV |
| Giant warrior (frost and forest guardians) | C6J5avpvCt5D3XfSKeaC |
| Old scholar giant (library keeper) | LvmvHEBEmMJBJw9UuhwO |
| Booming giant (bell-ringer) | HAvvFKatz0uu0Fv55Riy |
| Thing in the dark | wXvR48IpOq9HACltTmt7 |
| Grandmother | jVMsZEw3hfmEAe9OUUtS |

If a voice ID is refused, choose a similar one with `creative_list_voices`.
