# Handoff: blocky story Shorts

To the next Claude session: read this first, then the two skills. Written 29 December 2026. The work is saved in this repository, except the finished videos, which are too large. See `README.md` for the folders.

## What the user wants
- Vertical story Shorts, 9:16, 1080x1920, 60 fps, under 3 minutes, often in parts with cliffhangers and big twists. Simple words.
- **Animation drawn with code. ElevenLabs for voices only.** No AI pictures or AI video unless they ask. They stopped those calls more than once.
- Blocky 3D game-avatar characters, new and original for every story.
- Fights: clean, clear and smooth, in long calm wide shots with whole bodies visible, real contact and varied camera angles.
- A rich environment every time: sky, landmark, detailed floor, weather.
- Smooth movement in general, not only in fights.
- They liked writing the script together first, for *The Tower Is Upside Down*. After the script was approved, they asked for the remaining parts to be made without stopping.
- For each part: the full video, a small copy, and a title, caption with hashtags and description.
- Reply in simple language. Say honestly what was and was not checked.

The user sent two reference videos: a clean blocky duel, and a rainy night sword duel at a mountain temple. The lessons are in the skills. Learn from their craft; never copy their characters, outfits, places or exact sequences. Asked to compare honestly, the last verdict was: light, rain, floor and camera got closer, but the reference still has better cloth, softer faces and more natural body movement.

## The two skills
| Skill | Use |
|---|---|
| `blocky-story-shorts` | The whole job: idea, script, voices, animation, captions, sound, final video |
| `clean-fight-scenes` | Every scene with fighting or action; works together with the first |

Both now include the Tower story as a worked example in `assets/examples/tower/`: people, four worlds, the dark villain, all scripts and shots. Read `SKILL.md` first, then `references/cinematic.md`.

Steps: script, `new_project.sh`, voices, `words.py`, write `src/story.js`, stills, fight and jump checks, final render, check, deliver.

## Finished stories
| Story | Parts |
|---|---|
| I Never Felt a Single Punch | 3 |
| We Live on a Sleeping Giant | 3 |
| I Get Paid to Lose | 2 |
| My Sword Has My Name On It | 3 |
| My Lantern Went Out Ten Years Ago | 1 |
| The Tower Is Upside Down | 4 |

Also made: demos *Nobody Looks Up*, *Fight Demo Duel*, *Harbour Gate* and *Lighthouse Duel*.

## The Tower Is Upside Down: finished
All four parts are finished and were sent to the user. To change or redraw a part:
```
cd stories/tower/part4
npm install
python3 tools/words.py voice clips.json    # joins the recorded voices, no credits needed
tools/build.sh
tools/make_video.sh > render.log 2>&1      # about an hour, in the background
```
After changing `common.js` or a part's `body.js` (parts 3 and 4), run `stories/tower/mk.sh 4` in place of `tools/build.sh`. The other stories in `stories/` start the same way.

### Story secrets (spoilers; do not put them in captions or comments)
- The tower goes down, not up. "Kora ven tal" means "Please go back". Every guardian was a lock on the thing at the bottom.
- The thing copies voices. At the end of part 3 it comes out of the dark as Pim: no limp, cold hand, no breath in the cold.
- Back of the sign: "It will leave as someone you love." The real Pim is still below. Part 4 ends on his voice, with no hint of rescue.

| Character | Look |
|---|---|
| Nia | teenage girl, black ponytail, round goggles, yellow coat with white fur collar, climbing hook and red rope |
| Pim | her brother, 8, blue coat, red scarf, yellow boots, hand lamp, limps |
| Guardians | frost giant with an anchor; library keeper with a burning quill; mossy giant with antlers; bell-ringer with a golden bell helmet |

## Voices (ElevenLabs, model `eleven_v4`, one take per line)
| Story | Voice IDs |
|---|---|
| Tower | Nia `W3C2vBPukr5b5jvoXhPK`, Pim `XjGYkUkzth8BPs29fmcV`, frost and forest guardians `C6J5avpvCt5D3XfSKeaC`, keeper `LvmvHEBEmMJBJw9UuhwO`, bell-ringer `HAvvFKatz0uu0Fv55Riy`, thing at the bottom `wXvR48IpOq9HACltTmt7`, grandmother `jVMsZEw3hfmEAe9OUUtS` |
| Lantern | Suzu `WtA85syCrJwasGeHGH2p`, Genzo `OLapzOL4GdEnp4VnFKYr`, child `Nggzl2QAXh3OijoXD116` |
| Sword | narrator `TX3LPaxmHKxFdv7VOQHJ`, Tess `cgSgspJ2msm6clMCkdW9`, king `IKne3meq5aSn9XLyUdCD`, Bram `SOYHLrjzK2X1ezoPC6cr` |
| Paid to Lose | narrator `TX3LPaxmHKxFdv7VOQHJ`, Dazzle `SOYHLrjzK2X1ezoPC6cr`, Pip `Nggzl2QAXh3OijoXD116`, statue `WzVKtqQpTUUQ2JNx8YxI` |
| Sleeping Giant | narrator `TX3LPaxmHKxFdv7VOQHJ`, mayor `onwK4e9ZLuTAKqWW03F9`, gran `pFZP5JQG7iQjIQuC4Bku`, giant `nPczCjzI2devNBz1zQrb`, knocker `EXAVITQu4vr4xnSDxMaL`, Bea `cgSgspJ2msm6clMCkdW9` |
| Single Punch | narrator `TX3LPaxmHKxFdv7VOQHJ`, Ollie `bIHbv24MWmeRgasZH58o`, Pell `JBFqnCBsd6RMkjVDRZzb`, Dad `pqHfZKP75CvOlQylNhV4` |

Check the ElevenLabs credits before starting a new story.

## Lessons that save time
- The cinematic look at 60 fps takes about an hour to render per minute of video on 4 processors. Render one part per background job, with the longest time limit. Do not make a job wait in a queue: the waiting uses up its limit.
- Never rebuild a project while it is rendering.
- If a render is stopped, run it again; finished pieces are kept. Then check that the small copy is as long as the full one.
- Lightning must not flicker: use `steady:1` and a low `pow` in `bolt`, and run `motion_check.py` on every flashing shot.
- One clean duel is better than a crowded battle.
- Look at still frames of every shot before the final render. The checkers cannot see a blocked face.
- Claude cannot hear the sound, so always give the user a list of times to listen to. Speech-to-text was not run on the finished Lantern and Tower videos.

## Next
No new story has been chosen. Offer about five ideas (hook, rule, twist, last line), then write the script together.
