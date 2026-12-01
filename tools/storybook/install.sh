#!/bin/bash
# Copies freshly baked sheets from a bake folder into the game: ./install.sh <bake folder>
set -e; here="$(cd "$(dirname "$0")/../.." && pwd)"; mkdir -p "$here/art/storybook"
for s in base shadow Spring Summer Fall Snow; do cp "$1/$s.webp" "$here/art/storybook/$(echo $s | tr A-Z a-z).webp"; done
cp "$1/people.png" "$here/art/storybook/"
{ echo "// Where each sprite sits on its sheet in art/storybook: [x, y, w, h, base x, base y]. Written by tools/storybook"; printf "const SB_META="; cat "$1/meta.json"; echo ";"; } > "$here/js/storybook-meta.js"
