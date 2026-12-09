#!/usr/bin/env bash
# Builds the Dueck Drive game (src in this folder, Three.js from npm) into ../js/drive.bundle.js. The site itself needs no build step: only run this when you change something in here.
#   one-time:  npm install three esbuild   (in this folder)
set -e
cd "$(dirname "$0")"
npx esbuild main.js --bundle --minify --format=esm --target=es2020 --legal-comments=none --outfile=../js/drive.bundle.js
ls -la ../js/drive.bundle.js
