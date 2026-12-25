# new version numbers, so browsers load the changed files
cd "$(dirname "$0")/.."; V=$(date +%s); sed -i -E "s/\?v=[0-9]+/?v=$V/g; s/PDV=[0-9]+/PDV=$V/" index.html main.js match.js world.js; echo "v $V"
