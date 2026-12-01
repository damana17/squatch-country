# Storybook sprites
Models each thing in 3D, lights it from the upper left, and inks it into flat sprites on sheets.

1. Copy this folder somewhere outside the repo, run `node serve.js` there (port 8798).
2. Open `http://localhost:8798/page.html` in Chrome (needs WebGL2). It takes about three minutes; `log.txt` ends with `done`. `?o=regex` bakes only matching names, for trying things out.
3. From the repo, run `tools/storybook/install.sh <that folder>` after a full bake.

- `models.js`, `models2.js`: the models. New tree: add it to `mTree2` and to the list in `bake_game.js`. New object: add a model, a job, and draw it with `sbProp` or `sbPick` in `js/storybook.js`.
- `models3.js`, `bake_camp.js`, `page_camp.html`, `install_camp.js`: the Camp Hollow buildings. Bake with `page_camp.html` (only the camp sheets), install with `node install_camp.js <that folder>`; the other sheets stay as they are.
- `var.js`: the ink and color treatment (`story`), and the snow version.
- `eng.js`, `scene.js`, `posts.js`: mesh builder, renderer, shared parts.
- People are stored as data (part, light, plaid, ink); the game fills in outfit colors.

Sheets are made for 108-pixel tiles.
