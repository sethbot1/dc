#!/usr/bin/env bash
# Builds La Sbandata (this folder + vendor/three) into ../js/drift.bundle.js. Needs esbuild (npx fetches it). Afterwards bump VER in js/25-sbandata.js.
set -e
cd "$(dirname "$0")"; V=../../vendor/three
npx esbuild ${1:-main.js} --bundle --minify --format=esm --target=es2020 --legal-comments=none --alias:three=$V/three.module.js --outfile=${2:-../js/drift.bundle.js} --allow-overwrite
