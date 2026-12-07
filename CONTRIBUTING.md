# Working on Squatch Country together

Two of us work on this game. These rules keep us from overwriting each other.

## The short version

1. Say what you're working on (open an Issue, or just text).
2. `git pull` on `main`, then make a branch.
3. Make your changes, commit, push the branch.
4. Open a pull request on GitHub. The other person looks it over.
5. Merge it. The live site updates in a minute or two.

Nobody pushes straight to `main`. GitHub blocks it, so every change goes through a pull request.

## Step by step

### 1. Claim the work
Open an Issue on GitHub ("Add a second fishing spot", "Truck gets stuck in mud", whatever) and assign it to yourself. If the other person is already on something in the same area, talk first.

### 2. Start from the latest code
```bash
git checkout main
git pull
git checkout -b your-name/short-description
```
Example branch name: `andrew/new-fishing-spot`.

### 3. Work and commit
Commit often with a message that says what changed:
```bash
git add .
git commit -m "Add fishing spot at Merrill Lake"
```

### 4. Push and open a pull request
```bash
git push -u origin your-name/short-description
```
GitHub prints a link to open a pull request. Or, if you have the GitHub CLI:
```bash
gh pr create --fill
```

### 5. Review and merge
The other person plays the change and reads the diff. Then click **Squash and merge** on GitHub and delete the branch. Back on your computer:
```bash
git checkout main
git pull
```

### If you're working on something big
Pull in the other person's merged work every so often so you don't drift too far apart:
```bash
git checkout main && git pull
git checkout your-name/short-description
git merge main
```

## Merge conflicts
A conflict means you both changed the same lines. Git marks the spot in the file like this:
```
<<<<<<< HEAD
your version
=======
their version
>>>>>>> main
```
Keep the right version (or combine both), delete the marker lines, then `git add` the file and `git commit`. If you're not sure which version is right, ask the other person.

## Where things live

| File | What's in it |
|---|---|
| `index.html` | Page layout (HUD, title screen, buttons) and the list of scripts |
| `style.css` | All styling |
| `js/town-maps.js` | Town layouts drawn as text (Stevenson, Carson) and their buildings. Edit the rows to redesign a town; the legend is at the top of the file |
| `js/core.js` | Helpers, world map generation, game data, save state |
| `js/audio.js` | Sound |
| `js/graphics.js` | Rendering setup, ground, painted sprites |
| `js/people.js` | How every person is drawn: faces, hair, hats, clothes, walking |
| `js/first-person.js` | First-person view |
| `js/controls.js` | Map helpers, keyboard/touch input, hotbar, basic UI |
| `js/actions.js` | Player actions |
| `js/menus.js` | Shop and menu |
| `js/activities.js` | Vistas, the fishing catch card and grading, hunting and photos |
| `js/fishing-fp.js` | First-person fishing: the rod view, three methods (fly, spinner, bobber), lures and bait, bites, the fight, and the Tackle tab. Species lure ratings are in `FXSP`, lures in `FX_LURES` |
| `js/squatch.js` | Squatch AI, player update, day cycle |
| `js/towns.js` | Building interiors (grocery, diner, saloon, jail) and how buildings are drawn |
| `js/story.js` | Story mode, story panels, goals, acts 1-4 |
| `js/character.js` | Character & outfits, skills, calendar, economy, crew, cabin |
| `js/wildlife.js` | Hound, bears, cougars, rival, Cletus & the creek (behavior; drawing is in `js/animals.js`) |
| `js/animals.js` | How every animal is drawn (deer, elk, bear, cougar, hound, cat) in the storybook style from THEME.md. Keeps each sprite's old frame so hunting hit zones still line up |
| `js/events.js` | 1980 flashback, festivals |
| `js/extras.js` | Extra items and glue code |
| `js/bar-games.js` | Bar games |
| `js/pool.js` | Tavern pool table drawing and pool games (race, nine-ball, bank, trick shots) |
| `js/npcs.js` | NPCs and side quests, and the quest chain engine (multi-step quests) |
| `js/quest-chains.js` | Quest chains for Gus, Rosie, Dot and Big Swede, lines that change with the story, and each named NPC's own sighting |
| `js/world-extras.js` | Weather, mushrooms, sheds, Christmas tree, cabin decor, random side quests |
| `js/skill-perks.js` | Perks for every skill level 2-10, workbench crafts, recipes, wrench jobs, snowmobile |
| `js/business.js` | Entrepreneur skill, owned businesses (tavern, general store, lodge) and their add-ons, cabin add-ons |
| `js/upgrades.js` | Gear tiers (rod, rifle, camera, axe, light, truck, canoe, trail cams, cooler) and refining food, bait, ammo and materials |
| `js/shot.js` | Pixel-accurate shot placement, kill zones, wounded animals and blood trails |
| `js/winter.js` | Snow cover, frozen lakes, snowfields, sno-parks, downhill run minigame, winter rescues, ice fishing, snowmen |
| `js/winter-shelter.js` | No camping in winter: cabin or motel only |
| `js/home.js` | Multi-room home decorating, catalog furniture, framed photos, fish mounts, comfort |
| `js/apecave.js` | Walkable Ape Cave (lower and upper cave, features, darkness) and the spinning compass on the lava flow |
| `js/gold.js` | Gold panning minigame, prospecting for pay streaks, claims and sluice boxes on the Wind River; Prospecting skill |
| `js/toolbar.js` | Tool bar loadout: base tools, swappable slots, extra tools (gold pan, pick, trail cam, ice auger), Tools tab |
| `js/garden.js` | Gardening skill: garden beds at camp, crops by season, tending every couple of days, pests, harvests |
| `js/camp.js` | Camp Hollow lodge compound: site plan (lots along the drive and west lane), gravel walks, mown clearing, construction days, hired hands, camp trees stay cut while trees elsewhere regrow |
| `js/camp-art.js` | Camp Hollow art: the hunting lodge, outbuildings, timber gate, fences, lanterns and the flagstone fire courtyard |
| `js/saga.js` | The long story: act 2 clue favors, acts 3-6 as step lists (the 1980 trail, the threat, the home, fire season), endings, world markers |
| `js/riverboat.js` | The Columbia Belle sternwheeler (docked in Stevenson), blackjack and five-card draw, map marks, Cletus's contact |
| `js/garden-tend.js` | Hands-on garden tending minigame: watering, weeds and slugs, graded per bed |
| `js/hunt.js` | Skillful hunting: wind and scent, alert meters, snapping sticks, scope sway and breath, bullet drop and drift, lead, shot angles, blood reading, pushing, kill grades |
| `js/hunt-lure.js` | Hunting Kit: game calls (rhythm minigame), cover scent, deer decoy, bait pile, ground blind; lured animals walk in and stand broadside |
| `js/belts.js` | Tool belts: saved tool bar loadouts, switch button and B key, belt editor in the Tools tab |
| `js/shady.js` | Shady score (drugs, Rusty's lab, poaching, foraging) |
| `js/photography.js` | Photography skill, painted landmark photos, Pioneer photo assignments, album |
| `js/photo-spots.js` | More photo spots (Columbia Gorge, Beaver, Wind Mountain, Drano Lake, Mt. Hood from Underwood, Ape Cave, Panther Creek Falls, Falls Creek Falls): their viewpoints, paintings and photo jobs. Add new spots here |
| `js/dev.js` | Developer mode (jump to any act, set money, skills, season) |
| `js/storybook.js` | Storybook art: baked trees, people, the Cougar Store and props, cast shadows, ground finish. Falls back to the painted versions |
| `js/storybook-more.js` | Storybook art, part two: Bigfoot, the title screen, the truck, canoe and snowmobile, town buildings (lettered signs, lit windows), animals and props. Falls back to the painted versions |
| `js/storybook-meta.js` | Where each sprite is on its sheet. Written by `tools/storybook`, don't edit |
| `tools/storybook/` | Makes the sheets in `art/storybook`. Not loaded by the game |
| `js/render.js` | Main render |
| `js/interiors.js` | Insides of the town storefronts (hardware, gas stations, Carson Store, Home Valley Store, museum, church, Forest Service, post office, hatcheries): room layouts, what you can do in each, and their shop stock |
| `js/lodges.js` | Insides of the lodges and motels, camp host cabins, the Canopy Crane station and the Cougar Store: rooms, people and what you can do in each |
| `js/bldg-art.js` | Toolkit for one-of-a-kind buildings: outside painters, room floors, walls and decor. Read the top of the file before adding a building |
| `js/stevenson.js` | Stevenson's look: every building's outside, and its rooms |
| `js/carson.js` | Carson and Stabler's look, the Carson hatchery and the Wind River camp hosts: outsides and rooms |
| `js/river-towns.js` | Home Valley, Cook and Underwood's look: outsides and rooms |
| `js/mountain-towns.js` | Cougar and Trout Lake's look: outsides and rooms, including the Cougar Store |
| `js/fp3d.js` | 3D buildings in the first-person views. A new building needs a shape entry in F3_SHAPES (or it gets a plain gable roof) |
| `js/trees.js` | Tree species and ages, where each grows, which you can walk through. Add a kind to TKINDS and give it a habitat in pickTree |
| `js/talk.js` | Conversations: choices, personal trust, and how people share what they've seen. Anyone who just says a line gets one automatically |
| `js/saloon.js` | The Wind River Saloon. The detail standard for rooms: big pieces painted whole, every object a real thing with a reason to be there |
| `js/rooms.js` | Rooms rebuilt to the saloon's standard: Lava Rock Tavern, Cougar Store, Riverside Diner |
| `js/main.js` | Game loop and startup |

### Rules for the script files
- They are plain scripts that share one global scope, so anything defined at the top of one file can be used from any other file.
- **Load order matters.** The `<script>` tags in `index.html` run top to bottom. Code that runs right away (not inside a function) can only use things from files above it. Code inside functions can use anything. `main.js` starts the game, so it must stay last.
- To add a new file, put it in `js/` and add a `<script src="js/your-file.js"></script>` line in `index.html` above `main.js`.
- Two top-level names can't be the same across files. If you add a `const` or `function` at the top of a file, make sure that name isn't already used elsewhere (search the `js/` folder).

## Saves
Saves are stored in each player's own browser (`localStorage`, key `squatchCountry1`). Pushing code never touches anyone's save. If you change what's stored in the save state (`newState()` in `js/core.js`), make sure older saves still load, or rename the key so old saves are ignored.
