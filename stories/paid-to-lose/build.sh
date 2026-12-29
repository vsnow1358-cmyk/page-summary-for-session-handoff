#!/bin/bash
# build.sh 1|2|3|test  copy the shared kit into that part and bundle it
R="$(cd "$(dirname "$0")" && pwd)"; cp $R/kit.js $R/old.js $R/part$1/src/; cp $R/part$1.js $R/part$1/src/story.js; cd $R/part$1 && tools/build.sh
