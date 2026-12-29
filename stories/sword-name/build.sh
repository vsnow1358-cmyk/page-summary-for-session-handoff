#!/bin/bash
# build.sh 1|2|3|look : copy engine + kit into that part and bundle
R="$(cd "$(dirname "$0")" && pwd)"; B=$R/../../skills/blocky-story-shorts; P=$1; [ "$1" = look ] && { P=look; [ -d $R/look ] || cp -r $R/part1 $R/look; }
cp $B/assets/project/src/*.js $R/part$P/src/ 2>/dev/null || cp $B/assets/project/src/*.js $R/$P/src/; D=$R/part$P; [ "$1" = look ] && D=$R/look
cp $R/kit.js $D/src/; cp $R/$([ "$1" = look ] && echo look || echo part$1).js $D/src/story.js; cp $B/scripts/*.{sh,mjs,py} $D/tools/ 2>/dev/null; cd $D && tools/build.sh
