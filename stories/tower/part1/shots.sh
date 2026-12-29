#!/bin/bash
# shots.sh "list" fractions
rm -rf check/x; echo $1 | tr ' ' '\n' | xargs -P4 -I{} node tools/render.mjs still check/x {} ${2:-.15,.5,.85} 360 640; montage check/x/*.jpg -tile ${3:-6}x -geometry +2+2 check/x.jpg
