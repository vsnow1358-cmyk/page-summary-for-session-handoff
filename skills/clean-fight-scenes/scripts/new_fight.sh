#!/bin/bash
# new_fight.sh <new folder> [gate|harbor|duel|brawl] : a complete project with a working example fight
set -e; S=$(cd "$(dirname "$0")/.." && pwd); K=${2:-duel}; [ -f "$S/assets/examples/$K.js" ] || { echo "examples: gate harbor duel brawl"; exit 1; }
bash "$S/scripts/new_project.sh" "$1"; cp "$S/assets/examples/$K.js" "$1/src/story.js"; cd "$1"; echo '[]' > words.json; echo "# silent example fight" > script.txt
python3 -c "import json;p=json.load(open('project.json'));p.update(title='$K',fps=60);p.update(rain=[[0,9.8]]) if '$K'=='gate' else None;json.dump(p,open('project.json','w'),indent=1)"; tools/build.sh
