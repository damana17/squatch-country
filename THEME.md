# Squatch Country Theme (prototype)

The single source of truth for how Squatch Country looks, sounds and reads.
Every developer attaches this file to Claude so new UI, art and text match what's already in the game.

**How to attach it:** add this line to your `CLAUDE.md` (project or `~/.claude/CLAUDE.md`):
```
@THEME.md
```
If this file moves to its own repo, point the import at your local clone, e.g. `@~/squatch-theme/THEME.md`.

**Rule for Claude:** follow this file for any UI, art, copy or sound change. If a request conflicts with it, say so and ask before breaking the theme. Never invent new colors or fonts without adding them here first.

---

## 1. Concept
| | |
|---|---|
| **Voice** | Campfire tall tale. Redneck humor, cozy, never mean. |
| **Big idea** | A US Forest Service routed-wood sign is the whole UI housing. |
| **Picture** | The living storybook forest, full screen. UI floats on top as signs. |
| **Setting** | Gifford Pinchot National Forest, Washington. Real places, real species. |

## 2. Color tokens
Defined on `:root` in `style.css`. Use the variable, not the hex.

| Token | Hex | Use |
|---|---|---|
| `--wood` | `#6b4423` | Sign body |
| `--wood2` | `#56351a` | Darker sign wood |
| `--edge` | `#2e1c0d` | Sign borders, outlines |
| `--ink` | `#2e1c0d` | Text on cream |
| `--cream` | `#f3dc8f` | Routed lettering, primary text, buttons |
| `--fir` | `#1d452a` | Forest green accent |
| `--blaze` | `#ff7a1a` | Hot actions, selection, key hints (hunter-orange) |

**Supporting colors (already in use, keep consistent):**

| Hex | Use |
|---|---|
| `#10241a` / `#0d1a12` | Page / title background (deep forest) |
| `#1a0f06` | Drop shadow under signs and buttons |
| `#7a4e2a` → `#5e3a1e` | Sign gradient (top → bottom) |
| `#9a6a3e` | Sign top inner highlight |
| `#3a2412` | Hotbar slot fill |
| `#ffcf8a` | Sub-headings, events, tags |
| `#e9d3a0` / `#d9c08c` | Secondary / muted text |
| `#ffe2a0` | Prices |
| `#8bc34a` | Health bar, completed goals |
| `#e0a030` | Gas bar |
| `#c9a96a` | Inactive tab |
| `#f4ecd8` | Text inputs (paper) |
| `rgba(243,220,143,.25–.35)` | Dashed dividers |
| `#ffd97a` / `#a8cad8` | Window glow at night / by day |

**Saloon wood set** (`salWood` in `js/saloon.js`) for interiors:
`dk #2c1810` · `md #4a2a1a` · `lt #6e4228` · `hi #99633c` · `brass #c89a3c` · `brassHi #f0d078`

The game is dark-only (`color-scheme: dark`). No light theme.

## 3. Type
| Role | Font | Notes |
|---|---|---|
| Titles, headings, HUD labels, big buttons | **Alfa Slab One** (weight 400) | Routed-sign lettering. `h1` gets `text-shadow:0 3px 0 #2e1c0d` |
| Body, buttons, HUD, menus | **Pixelify Sans** (400/600) | Pixel body text |
| The digit 5 only | **Tiny5** | Loaded with `text=5`; listed first in the stack |
| Playing cards | Georgia, serif | Exception for card faces only |

Stack: `'Tiny5','Pixelify Sans',system-ui,sans-serif`. Body `16px/1.4`. Ligatures off.
Sizes: `h2` 26px · `h3` 17px (`#ffcf8a`) · body 15–16px · small 12–13px · never below 9px.

## 4. Components
Reuse these classes. Don't build look-alikes.

- **`.sign`**: the base panel. Wood gradient, 3px `--edge` border, 8px radius, `0 3px 0 #1a0f06` shadow, cream text.
- **`.btn`**: cream fill, ink text, 2px edge border, 6px radius, min 44px tall, `0 3px 0` shadow; presses down 2px on `:active`.
  - `.btn.hot` = blaze orange, the main action. One per group.
  - `:disabled` = 45% opacity.
- **`.tabs .btn`**: `#c9a96a` off, cream `.on`.
- **`.row`**: list line with name/`small` on the left, `.r` actions on the right, dashed divider under it.
- **`.slot`**: 52px hotbar square (42px on phones), pixelated 36px icon, blaze ring when `.sel`.
- **`.tbtn`**: round touch button, cream, 3px edge, 4px shadow.
- **`.polaroid`**: photo frame, off-white `#f4f1e8`, thick bottom margin.
- **`#xBtn`**: round cream close button pinned to the panel corner.
- **Focus**: `outline:3px solid #fff; outline-offset:2px` on every focusable control.

## 5. Layout
- HUD signs pinned top (left: stats, right: place + squatch sign + goal card). Fixed widths with `clamp()`; text ellipsizes, never wraps or jumps.
- Hotbar bottom center. Touch stick bottom left, A/B buttons bottom right, above the hotbar.
- Modals: centered `#panel` sign, `min(560px,96vw)`, max 88vh, scrolls inside.
- Respect `env(safe-area-inset-*)` on every edge-pinned element.
- Tap targets ≥ 44px. Phone breakpoint `max-width:600px`; short screens `max-height:520px`.
- Things that change (quotes, goals, HUD values) reserve their height so buttons below don't move.
- Honor `prefers-reduced-motion`: drop transitions.

## 6. Visual rules (all game art)

### 6.1 Rules for all art
- **Storybook, at full resolution.** Bold dark ink outlines, rich color, hard shadows, edges smooth at screen resolution. No blur filters. (UI icons stay pixel.)
- **Two ways to make art.** Baked sprites in `art/storybook` (trees, people on the map, every town building, Bigfoot, the animals, the truck, canoe and snowmobile, the title screen's timber, and the map props), made by `tools/storybook` from 3D models; don't paint over the sheets by hand. Everything else is painted in code. Every baked thing needs a painted version as a fallback.
- **Ink** for baked sprites is `#22182a`; cast shadows are `#2a1f5c` (`#4a5a9c` on snow) and fall to the right.
- **16 units per map tile.** Every painter (buildings, rooms, furniture, props) uses this scale. y runs down.
- **Paint with the shared helpers** in `js/graphics.js` and `js/bldg-art.js`: `RR` (rounded rect), `E` (ellipse), `LN` (line), `PG` (polygon), `SHD` (ground shadow), `sh(col,amt)` (shade a color). Don't call raw canvas APIs when a helper exists.
- **Shade, don't invent.** Darker or lighter versions of a color come from `sh(col,-.2)` / `sh(col,.2)`, not new hexes.
- **Every object gets 3 things:** a soft ground shadow (`SHD` or `rgba(0,0,0,.25–.3)` ellipse), outlines/trim a shade darker (`sh(col,-.35)`), and one thin highlight line on its lit edge (`rgba(255,255,255,.3–.45)`).
- **Light from the upper left.** Highlights go on the top/left edges, shade on the bottom/right.
- **Real things only.** Every object is a real item with a reason to be there (the `js/saloon.js` standard). No filler shapes, no fantasy props.
- **Real Pacific Northwest look.** Douglas fir, cedar, bigleaf maple, alder, basalt, moss, gravel Forest Service roads, rusty trucks, Columbia River towns.
- **Rich, natural colors.** Saturated greens, gold paths, clear blue water, fall color at full strength. Buildings and people stay a step earthier so they read against it. Neon and blaze orange stay small accents.
- **Same seed, same look.** Random detail uses a seeded `mulberry(seed)` so a place looks the same every visit. Never `Math.random()` in a painter.

### 6.2 Every visual must handle conditions
Each painter checks these and changes its look. A building that ignores them looks broken.

| Condition | Where it comes from | What changes |
|---|---|---|
| Night | `u.night` / `dark()>.3` | Windows glow `#ffd97a`, lamps get a soft halo `rgba(255,220,130,.28)`, neon turns on (`baNeon`) |
| Day | not night | Windows are sky glass `#a8cad8` |
| Snow | `u.snow` / `snowOn()` | Snow caps on roofs and sills (`baSnow`, `#f4f6fa`), bushes go `#e8eef0`, chimneys get a cap |
| Weather / season | `c.wx`, `c.se` (photo painters) | Rain, fog, fall color, spring bloom |
| Wind / time | `T` (game time) | Small motion only: chimney smoke, flags, water |

### 6.3 New building (outside)
1. **Place it** in `js/town-maps.js`: mark the footprint with `o` tiles in the town rows, add a building entry (`kind`, `scene` or `act` or `blurb`, `art:'town_id'`). Keep the tile below the bottom-middle walkable for the door.
2. **Paint it** in that town's file (`js/stevenson.js`, `js/carson.js`, `js/river-towns.js`, `js/mountain-towns.js`) as `BLDG_ART.town_id=u=>{...}`. Prefix the id with the town (`stv_`, `crs_`...). One comment line above it saying what the building is.
3. **Frame:** width `u.W`, ground at `u.B`. Footprint starts around `y=10`. Roofs, chimneys, steeples and signs can go up to about `y=-28`. Door at the bottom middle (`u.W/2`) with `baDoor`.
4. **Build from the toolkit**, in this order: walls (`baClap`, `baBatten`, `baBrick`, `baStone`) → roof (`baShingle`) + `baSnow` → windows (`baWin`) → door (`baDoor`) → sign (`baSign`) → trim, awning (`baAwning`), lamps (`baLamp`), chimney (`baChimney`), flag, bushes (`baBush`), posts and rails.
5. **Signs** use `baSign` with Alfa Slab One and cream `#f3dc8f` lettering unless the real business has its own colors.
6. **3D shape:** add an `F3_SHAPES` entry in `js/fp3d.js` so it isn't a plain gable roof in first person.
7. **Every building is its own.** No copy-paste of another building with a new color. Match the town's character:

| Town | Look |
|---|---|
| Stevenson | Columbia River town: brick, painted clapboard, big storefront windows |
| Carson / Stabler | Mill and hot-spring town: plain clapboard, metal roofs, working buildings |
| Home Valley, Cook, Underwood | Small river settlements: farmhouses, orchards, docks, simple stores |
| Cougar, Trout Lake | Mountain towns: log and board-and-batten, steep roofs for snow, wood smoke |
| Forest / camps | Forest Service brown, routed-wood signs, rough timber, tarps, rust |

### 6.4 New room (inside)
- Rooms are `SCN` entries. Give one a finish: `fin:{floor, floorCol:[a,b], wall, wallCol, trim, decor:[...]}`. Pick from the existing floor, wall and `ROOM_DECOR` types listed at the top of `js/bldg-art.js` before making new ones.
- **Saloon standard** (`js/saloon.js`, `js/rooms.js`): big pieces (bars, counters, shelves, stages) are painted whole across their run of tiles, not tile by tile. Small things (bottles, cans, mugs, stools) get their own painter with shadow, body, highlight and label.
- Back wall is the tile above the room (y -16..0). Decor with `y=0` hangs there.
- Fill shelves and walls with things that business would really have. A bait shop has tackle and coolers, not books.
- Interiors use warm wood (`salWood` set) unless the place is clearly something else (chrome diner, tile hatchery, concrete garage).

### 6.5 New location (outside of towns)
- **Terrain** comes from the map tiles (legend at the top of `js/town-maps.js`). Use existing tile types: grass, meadow, conifer, creek, gravel road, trail, boulder, cliff, huckleberry. Add a new tile type only if nothing fits, and add it to the legend.
- **Trees** come from `TKINDS` in `js/trees.js` and pick species by habitat (elevation, water, dry east side, Gorge, lava and blast zone, old growth). A new place uses the habitat that's true for the real spot.
- **Landmarks and viewpoints** are photo spots in `js/photo-spots.js`: a `SPOTS` entry (name, where, map position, tip, blurb) and a painter. The painter paints the real place, uses `D` for sharpness (0.1 blurry to 1 sharp), `c.lt`/`c.wx`/`c.se` for light, weather and season, and `r()` for seeded detail.
- **People and signs** for a place go in `OBJ` (`js/core.js`) and `NPCDEF`/`AMB` (`js/npcs.js`). People are drawn by `js/people.js`; don't draw people by hand.
- **Real geography.** It goes where it really is in Skamania County and the Gifford Pinchot, and looks like it: basalt for the Gorge, lava rock near Mt. St. Helens, meadows and huckleberries up high.

### 6.6 Wildlife
**Storybook style:** real anatomy, cartoon finish. Shapes, proportions and colors come from the real animal; the finish (ink line, simple tones, lively eyes) makes it feel hand-drawn. Not stiff geometry, not flat color, not a mascot. Game code: `js/animals.js` (use its `anGroup`, `anLimb` and `anPose` for any new animal). Mockup: `mockups/wildlife.html`.

**The cartoon finish (every animal):**
- **One bold ink outline** (`#24160c`) around the whole silhouette, never between its parts. Draw the ink silhouette of all parts first, then the fills on top.
- **Three tones:** base coat, a warm light rim on the upper-left (`rgba(255,236,200,.24)`), a shadow rim on the lower-right (`rgba(40,20,8,.34)`), done as masks over the whole animal so the parts blend.
- **Fur strokes:** short, sparse strokes a shade lighter and darker than the coat, following the body.
- **Eyes:** a little bigger than life, dark with a white catchlight; deer get a pale eye ring.
- **Soft ground shadow** (`SHD`) under every animal.

**Real shapes:**
- Deep chest, tucked-up flank, rounded rump, muscled ham and shoulder.
- Hind leg bends **backward** at the hock; front leg is straight at the knee. Legs taper to thin lower legs and dark hooves.
- Neck comes off the top of the chest. Long, tapered muzzle with a dark wet nose.
- Smooth curves only (`mkPath`, `limbPts`, `group` in the mockup). No boxes or straight-edged bodies.
- Only species that live here: black-tailed deer (not whitetail), Roosevelt elk, black bear, cougar, coyote.

**Sizes (match the game's current sprites, 16 units per tile):**

| Animal | Shoulder | Body (rump to chest) | Belly height | Notes |
|---|---|---|---|---|
| Black-tailed deer | 8.2 units | ~1.05x shoulder | ~0.58x shoulder | Big mule-style ears, black tail, white throat and rump. Bucks: forked antlers |
| Roosevelt elk | 10.7 units (1.3x deer) | ~1.2x shoulder | ~0.53x shoulder | Thick dark neck and mane, pale rump. Bulls: 6-point rack swept back, about 0.8x shoulder height |
| Black bear | as `drawBear` (1.25 scale) | stocky | low | `js/wildlife.js` |
| Young (fawn, calf) | ~0.6x adult | shorter | relatively longer legs | Bigger head and ears; fawns spotted |

Keep these ratios everywhere an animal appears.

**Colors:**

| | Summer | Fall | Winter | Details |
|---|---|---|---|---|
| Deer coat | `#a26a38` (red) | `#8a6240` | `#7c6e62` (grey) | Belly `#e6d6b6`, legs `#8a5e38`, face `#8e6440`, white `#f4ecdc` throat/muzzle/rump, dark `#3e2a1a` forehead, black `#22170f` tail |
| Elk body | `#b88a56` | `#ad8452` | `#c8aa7c` (paler) | Neck/mane `#4a2c18`, head `#5e3e24`, legs `#3e2616`, rump `#eedbb0` |
| Antlers | `#eadcb8` | | | Far antler `sh(col,-.3)`. Bucks and bulls drop them in late winter |

**Poses every big animal needs:** stand, walk, alert (head high, ears up), graze (head down), bed (legs folded). Bulls also bugle in the fall rut (head up, breath vapor in cold).

**Conditions:** coat follows the season, snow sits on the back in winter, at night the animal darkens with the scene and only the eyes catch light (eye shine painted after the night overlay).

### 6.7 Before you call art done
- [ ] Looks right at night, in snow and in daylight
- [ ] Shadow, darker trim and a highlight on every object
- [ ] Only theme colors or `sh()` shades of them
- [ ] Seeded random, same look every visit
- [ ] Door is walkable and lines up with the bottom middle
- [ ] Has an `F3_SHAPES` entry (buildings) and works in first person
- [ ] Every object is a real thing that belongs there
- [ ] Doesn't look like another building with the colors swapped
- [ ] Animals: real shapes, one outer ink line, light and shadow rims, sizes from the table, all poses and seasons

## 7. Writing
- Plain, short sentences. Second person ("You").
- Folksy, local and a little dry: "Somewhere out in the timber, the big fella's watching."
- Humor comes from characters and situations, never punching down.
- Use real place names (Stevenson, Carson, Cougar, Trout Lake, Wind River, Mt. St. Helens).
- Buttons are short verbs: "Cast", "Buy", "New story". Prices as `$12`.
- Key hints in `<em>` (rendered blaze orange): "Press <em>E</em> to fish".
- No emoji in game text.

## 8. Do / Don't
| Do | Don't |
|---|---|
| Use the `:root` variables | Add new hexes in random files |
| Wrap UI in `.sign` | Flat modern cards, glassmorphism, gradients outside the sign set |
| Alfa Slab One for headings | Any other display font |
| One `.hot` button per group | Several orange buttons fighting |
| Hard 0-blur drop shadows (`0 3px 0`) | Soft blurred shadows |
| Bold ink outlines and hard shadows | Thin gray lines, soft shading, blurry sprites |
| Keep HUD sizes fixed | Let text resize or reflow signs |

## 9. Changing the theme
1. Edit this file in a pull request first (or with the code change).
2. Update `style.css` tokens to match.
3. The other developer reviews both. Merged = everyone's Claude picks it up on next pull.

---
*Prototype v0.5 (storybook art). Extracted from `style.css`, `index.html`, `js/wildlife.js`, `js/graphics.js`, `js/bldg-art.js`, `js/saloon.js`, `js/rooms.js`, `js/town-maps.js`, `js/trees.js`, `js/fp3d.js` and `js/photo-spots.js` as of 2026-12-01.*
