# Squatch Country

A Sasquatch-hunting, fishing, camping and mudding game set in Washington's Gifford Pinchot National Forest.

**Play it:** https://damana17.github.io/squatch-country/

Plain HTML, CSS and JavaScript. No build step and no dependencies.

## Project layout
- `index.html`: the page and the list of scripts
- `style.css`: styling
- `js/`: the game code, split by feature (see [CONTRIBUTING.md](CONTRIBUTING.md) for what's in each file)

## Play locally
Open `index.html` in any modern browser. If your browser blocks the scripts when the file is opened directly, run a local server from this folder instead:
```bash
python3 -m http.server 8000
```
Then open http://localhost:8000.

## Developer mode
For testing. Open the game with `?dev=1` on the URL (or press <kbd>`</kbd> on the title screen), then click **Developer**. Pick a start point (any act or ending), money (or infinite), skill levels, shady score, season, time and weather. In game, <kbd>`</kbd> or the menu's **Dev** tab changes them live. Dev games save to their own slot, so your real save is safe.

## Working on it
Read [CONTRIBUTING.md](CONTRIBUTING.md) first. In short: branch, pull request, review, merge. Nobody pushes straight to `main`.

## Hosting
GitHub Pages serves the `main` branch from the repo root. Anything merged into `main` goes live within a minute or two.
