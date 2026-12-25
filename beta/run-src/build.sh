#!/usr/bin/env bash
# Builds Corri, Dueck! (this folder + vendor/three) into ../js/run.bundle.js. Needs esbuild (npx fetches it). Afterwards bump VER in js/21-corri-dueck.js.
set -e
cd "$(dirname "$0")"; V=../../vendor/three
npx esbuild main.js --bundle --minify --format=esm --target=es2020 --legal-comments=none --alias:three=$V/three.module.js --alias:three/examples/jsm/utils/BufferGeometryUtils.js=$V/jsm/utils/BufferGeometryUtils.js --outfile=../js/run.bundle.js --allow-overwrite
