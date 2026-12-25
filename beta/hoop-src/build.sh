#!/usr/bin/env bash
# Builds Il Campetto (this folder + vendor/three) into ../js/hoop.bundle.js, and the same rules for the game server into ../../server/hoops-sim.js. Needs esbuild (npx fetches it). Afterwards bump VER in js/23-campetto.js.
set -e
cd "$(dirname "$0")"; V=../../vendor/three
npx esbuild main.js --bundle --minify --format=esm --target=es2020 --legal-comments=none --alias:three=$V/three.module.js --alias:three/examples/jsm/utils/BufferGeometryUtils.js=$V/jsm/utils/BufferGeometryUtils.js --outfile=../js/hoop.bundle.js --allow-overwrite
npx esbuild net/sim.js --bundle --minify --platform=node --format=cjs --target=node22 --legal-comments=none --banner:js="// Built from hoop-src/net/sim.js by hoop-src/build.sh. Do not edit by hand." --alias:three=$V/three.module.js --alias:three/examples/jsm/utils/BufferGeometryUtils.js=$V/jsm/utils/BufferGeometryUtils.js --outfile=../../server/hoops-sim.js --allow-overwrite
