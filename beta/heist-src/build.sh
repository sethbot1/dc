#!/usr/bin/env bash
# Builds Golden Dueck Heist (src in this folder, Three.js from npm) into ../js/heist.bundle.js. The site itself needs no build step: only run this when you change something in here.
#   one-time:  npm install   (in this folder)
set -e
cd "$(dirname "$0")"
npx esbuild main.js --bundle --minify --format=esm --target=es2020 --legal-comments=none --outfile=../js/heist.bundle.js
ls -la ../js/heist.bundle.js
