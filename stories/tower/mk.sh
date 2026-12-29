#!/bin/bash
# mk.sh N : join the shared code and the shots of part N, then bundle
cd "$(cd "$(dirname "$0")" && pwd)"/part$1; { sed "s/part 2: Please Go Back/part $1/" ../common.js; cat body.js; echo "window.TAIL=$(python3 -c "import json;print(json.load(open('project.json'))['tail'])");"; echo "start();"; } > src/story.js; tools/build.sh
