#!/usr/bin/env bash
# Builds ¡Corre, Mateo! (src in this folder, Three.js from npm) into ../js/run.bundle.js. The site itself needs no build step: only run this when you change something in here.
#   one-time:  npm install   (in this folder)
set -e
cd "$(dirname "$0")"
npx esbuild main.js --bundle --minify --format=esm --target=es2020 --legal-comments=none --outfile=../js/run.bundle.js
ls -la ../js/run.bundle.js
