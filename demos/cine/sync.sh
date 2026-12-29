#!/bin/bash
# engine files only: never touches src/story.js
for f in core people fight env world hero cine; do cp "$(dirname "$0")"/../../skills/blocky-story-shorts/assets/project/src/$f.js "$(dirname "$0")"/src/; done
