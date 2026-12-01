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
| **Picture** | The living pixel forest, full screen. UI floats on top as signs. |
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

## 6. Pixel art
- Canvas renders with `image-rendering: pixelated`. No smoothing, no blur.
- **16 units per map tile.** Painter coordinates use this scale (see `js/bldg-art.js`).
- Buildings: door bottom-middle, footprint from about y=10, chimneys/signs up to y=-28. Must handle `night`, `snow` and window `glow`.
- **Detail standard (`js/saloon.js`):** big pieces painted whole, not tile by tile. Every object is a real thing with a reason to be there. Add a soft ellipse shadow under objects, a highlight line on wood/glass, and outlines a shade darker than the fill (`sh(col,-.35)`).
- Shade with `sh(col, amount)` instead of hand-picking new hexes.
- Real Pacific Northwest look: firs, cedars, basalt, gravel roads, rusted trucks, Forest Service brown.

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
| Pixelated canvas art | Smoothed or vector-looking sprites |
| Keep HUD sizes fixed | Let text resize or reflow signs |

## 9. Changing the theme
1. Edit this file in a pull request first (or with the code change).
2. Update `style.css` tokens to match.
3. The other developer reviews both. Merged = everyone's Claude picks it up on next pull.

---
*Prototype v0.1. Extracted from `style.css`, `index.html`, `js/bldg-art.js` and `js/saloon.js` as of 2026-12-01.*
