#!/bin/bash
# strips.sh part "shots" [n] : motion strips, up to 4 at once
cd "$(cd "$(dirname "$0")" && pwd)"/part$1; N=${3:-24}; F=$(python3 -c "print(','.join(f'{(i+.5)/$N:.3f}' for i in range($N)))")
echo $2 | tr ' ' '\n' | xargs -P4 -I{} sh -c "rm -rf check/s{}; node tools/render.mjs still check/s{} {} $F 270 480 && montage check/s{}/*.jpg -tile 12x -geometry 160x284+1+1 check/m{}.jpg"
