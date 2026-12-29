# Blocky story Shorts

Vertical animated story Shorts (9:16, 1080x1920) drawn with code, with recorded voices, captions and sound. New here? Read [HANDOFF.md](HANDOFF.md) first. **It gives away the endings.**

| Folder | What is in it |
|---|---|
| `skills/` | The two Claude skills: `blocky-story-shorts` makes a whole video, `clean-fight-scenes` makes the fights |
| `stories/` | Code, scripts and voices for the six finished stories |
| `demos/` | Short tests of the style, fights and places |
| `posting-guides/` | Titles, captions, descriptions and notes for each story |

| Story folder | Story | Parts |
|---|---|---|
| `never-felt-a-punch` | I Never Felt a Single Punch | 3 |
| `sleeping-giant` | We Live on a Sleeping Giant | 3 |
| `paid-to-lose` | I Get Paid to Lose | 2 |
| `sword-name` | My Sword Has My Name On It | 3 |
| `lantern` | My Lantern Went Out Ten Years Ago | 1 |
| `tower` | The Tower Is Upside Down | 4 |

## Make a video again
Needs Node.js, Python 3 with numpy and Pillow, ffmpeg and Chromium with Playwright.
```
cd stories/tower/part4
npm install
python3 tools/words.py voice clips.json
tools/build.sh
tools/make_video.sh
```
The finished videos are not in this repository because they are too large. The commands above make them again.
