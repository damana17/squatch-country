# Squatch Country: Design Plan (brainstorm)

Ideas for where the game goes next, mapped onto what's already in the code.

## The big picture
The game is about **becoming Mayor/Commissioner and building out the town**.
Acts 1-4 all build toward **discovering Sasquatch's home**. What you do there,
plus how you played up to that point, picks one of **three endgames**.

## Story structure

| Act | Today (`js/story.js`) | Change |
|---|---|---|
| 1 | Camp, tracks, arrest | Keep |
| 2 | Earn town trust, 1969 clues, sheriff | Add: help first newcomers open stores (civic rep starts here) |
| 3 | Carved tooth, 1980 flashback, photo of Squatch | Photo/kill choice moves later; Act 3 ends with a lead on the home |
| 4 | Ending picked from the photo | **New:** search for Squatch's home. Ends at the home with the big choice |
| Endgame | Free roam | **New:** one of three endgames below, plus natural disasters |

### Morality tracking
Built: `S.shady` (0-100, `js/shady.js`). Raised by running Cletus's packages,
working with Rusty, letting Rusty's lab run once you know about it, poaching
(no tag) and foraging. Turning in the lab lowers it. Later: search and rescue,
helping shop owners and leave-no-trace should lower it. It colors dialogue in Acts 2-4 and gates
which choices show up at the home.

### The three endgames
1. **Corrupt Mayor** (high shady + kill Sasquatch). Replaces today's "Felony" dead end.
   You become mayor. The goal is max money: kickbacks, sell land to developers,
   rig permits, tourist traps. Town grows fast but ugly. Disasters hit harder.
2. **Rural Oasis Mayor/Commissioner** (photograph Sasquatch, keep the woods).
   Grows from today's "Keeper" ending. Build a thriving small town: local shops,
   trails, parks, conservation. Slower money, happier town, disasters easier to weather.
3. **Become Sasquatch** (low shady + earned Squatch's trust at the home).
   You play as a Sasquatch: romp the woods, dodge hunters and drones, spook
   campers, protect the home. Reuses Squatch AI/movement from `js/squatch.js`.

Today's "Fame" ending could fold into Oasis or Corrupt depending on `S.shady`.

## Town building
- Newcomers show up wanting to open a business. You help them: find a lot,
  front money, gather materials, win town votes.
- Store types: **boutique, clothing store, bookstore, brewery, coffee shop**,
  outfitter, ski/bike rental, paintball park.
- Each store adds income, unlocks items/activities, and raises town rep.
- As mayor/commissioner: zoning, budgets, roads, permits, events.
- Fits into `js/towns.js` (towns and interiors) and the economy in `js/character.js`.

## Photography (built for the 3 existing landmarks: `js/photography.js`)
- New skill: **Photography** (add to `SKILLS` in `js/character.js`).
- Photo quests: waterfalls, viewpoints, hikes, mountain summits, landmarks.
- Higher skill = sharper, better-framed photos that sell for more and count for
  higher-tier quests. Low skill = blurry or crooked shots.
- Builds on the vistas/photos code in `js/activities.js`.
- **Climbing**: summit quests on the mountains for the best viewpoint shots.

## Search and Rescue
- Join the county SAR team. Calls come in: lost hikers, injured climbers,
  stuck snowmobilers, avalanche victims.
- Uses Tracking, Outdoors and the new winter skills. Big rep and low-shady boost.

## Outdoor activities
| Activity | Season | Skill to unlock |
|---|---|---|
| Hiking / photo hikes | All | Outdoors |
| Climbing mountains | Summer | Outdoors + Climbing |
| Mountain biking | Spring-Fall | Outdoors |
| Skiing | Winter | Winter Sports |
| Snowboarding | Winter | Winter Sports |
| Snowshoeing | Winter | Outdoors |
| Snowmobiling | Winter | Mechanics |
| Paintball | All | Gaming |
| River boats | Endgame | see below |

## Skills that unlock activities
- **Outdoors** skills (Outdoors, Tracking, new Climbing, new Winter Sports) unlock trails, peaks, SAR missions.
- **Gaming** skills (new Gaming: bar games, paintball, cornhole) unlock tournaments and the paintball park.
- Each skill level opens a new activity or store perk. Uses the existing XP system (`XPT`, `PERK`).

## Endgame content
- **Natural disasters**: wildfire, flood, landslide/mudflow, volcano (Mt. St. Helens / Adams),
  winter storm. Damage buildings and roads; SAR and town prep matter.
- **River boats**: three options in the endgame, one per path:
  - Corrupt: big casino/party boat (money, shady)
  - Oasis: guided eco/scenic river tours
  - Sasquatch: you can't drive one, but you can raid or sink them

## Developer mode (built: `js/dev.js`)
For testing. Turn on from the title screen (hidden key combo or `?dev=1` in the URL).
- Jump to **any act or endgame path** (Corrupt, Oasis, Sasquatch).
- Money: **infinite** or a set amount.
- Set every **skill level** by hand (including Photography and new ones).
- Set `S.shady`, season, weather, time of day; trigger any disaster.
- Should not touch the real save slot.

## Suggested build order
1. Developer mode (makes everything else faster to test)
2. Photography skill + photo quests
3. `S.shady` tracking
4. New stores and town building
5. Winter sports, mountain biking, snowmobiling, paintball
6. Search and Rescue
7. New Act 4 (Squatch's home) and the three endgames
8. Natural disasters and river boats
