# Storybook sprites
Models each thing in 3D, lights it from the upper left, and inks it into flat sprites on sheets.

1. Copy this folder somewhere outside the repo, run `node serve.js` there (port 8798).
2. Open `http://localhost:8798/page.html` in Chrome (needs WebGL2). It takes about three minutes; `log.txt` ends with `done`. `?o=regex` bakes only matching names, for trying things out.
3. From the repo, run `tools/storybook/install.sh <that folder>` after a full bake.

- `models.js`, `models2.js`: the models. New tree: add it to `mTree2` and to the list in `bake_game.js`. New object: add a model, a job, and draw it with `sbProp` or `sbPick` in `js/storybook.js`.
- `models3.js`, `bake_camp.js`, `page_camp.html`, `install_camp.js`: the Camp Hollow buildings. Bake with `page_camp.html` (only the camp sheets), install with `node install_camp.js <that folder>`; the other sheets stay as they are.
- `page_more.html`, `bake_more.js`, `install_more.js`: everything else, one sheet group at a time. Bake with `page_more.html?o=^b_` (a regex on `sheet:name`), install with `node install_more.js <that folder>`. Installing replaces a whole sheet, so always bake a sheet group in full. `?prev=1` saves `preview.png` instead: every match on grass at game size, signs lettered, for checking before a real bake.
  - `models4.js`: Bigfoot (sheet `crit`), the truck, canoe and snowmobile in eight headings.
  - `models5.js`: the town buildings, one sheet per town (`b_stv`, `b_crs`...) plus `…snow` and `…shadow`. The building kit at the top (`wall`, `roofGX`, `roofGZ`, `win`, `door`, `sign`, `porch`, `house`...) keeps openings out of stone and log walls. Sign boards are baked blank: `sign()` records the text and the game letters it (`SB_META.signs`).
  - `models6.js`: the animals, built in the painted version's frame (js/animals.js) so the hunting hit zones still line up. Deer and elk in three coats, eight poses, both ways (`ani_deer`, `ani_elk`); bear, cougar, hound and cat (`ani_big`); squirrel, turkey and duck (`ani_small`).
  - `models7.js`: map props (`props`, `propssnow`, `propshadow`).
  - A job's `q` lowers the light samples for small things (`q:.5` is plenty for an animal).
- `var.js`: the ink and color treatment (`story`), and the snow version.
- `eng.js`, `scene.js`, `posts.js`: mesh builder, renderer, shared parts.
- People are stored as data (part, light, plaid, ink); the game fills in outfit colors.

Sheets are made for 108-pixel tiles.
