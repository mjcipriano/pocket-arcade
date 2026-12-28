---
name: codex-art
description: Get game art (sprites, reel symbols, item icons, backgrounds, menu card covers) by requesting images from OpenAI Codex, then integrate them into a Pocket Arcade game. Use when a game needs new or better-looking images, or when the user mentions Codex images.
---

# Codex art

`codex_art.py` sends each image to the signed-in Codex app and saves a trimmed, resized WebP. It uses the ChatGPT sign-in, so there is no API key, but every image counts against that plan's limits. Codex runs in a read-only sandbox.

1. **Look at the game first.** Find where art is drawn, its display size, and the colours behind it. Prefer replacing art that is visibly weak. Leave the botanical plates (Decked Out Garden, Acquire All the Plants) alone unless asked: generated plants can be botanically wrong, so check each one against its description.
2. **Write `art/<game-id>.json`.** One file per game, kept in the repo so the set can be extended in the same style. See `art/xeno-vault.json`.
   - `out`: output folder, relative to the manifest. Usually inside `site/games/<game-id>/`.
   - Menu covers all live in `art/covers.json`: add `"<game-id>/cover"`, then set `"cover":"cover.webp"` in the game's `game.json`.
   - `style`: shared by every image. This is what makes a set match.
   - `images.<name>.prompt`: the subject only. Describe the silhouette and main colour.
   - Per image or in `defaults`: `size` [w, h] (about 2-3x display size), `transparent` (default true; false for backgrounds and covers, which are centre-cropped), `pad`, `format`, `refs` (image paths relative to the manifest, used as style references), `refs_note` (replaces the "style only" wording, for example to keep a character's design).
   - `"sheet": true` at the top level: opaque images are requested four to a sheet and cut apart, using a quarter of the allowance. Use for large sets; add `--single` for corrections. See `art/deck/`. Transparent images can share a sheet too. `"grid": 4` puts sixteen on one sheet, which suits small icons.
   - Art the game recolours: ask for the part in "one saturated pure magenta", then run `tint.py <folder> --proof sheet.png` to split each picture into neutral shading plus a mask. See `art/spending-items.json` and `pic()` in `site/games/spending-all-my-money/art.js`. If pink specks remain, recut that image and split it with `--wide name`.
3. **Generate.** `python .claude/skills/codex-art/codex_art.py art/<game-id>.json`. Allow about a minute per batch of eight. Existing files are kept; redo one with `--only name --force`.
4. **Look at every image**, at full size and at display size, on the game's background. Redo any that are off-style or unreadable. On sheets, look at the edges for a sliver of the next picture; recut those from the original.
5. **Integrate.** Load with relative URLs (`new URL('x.webp', import.meta.url)` in modules), because releases are served from a commit-specific folder. Preload art used in animation. Remove `image-rendering:pixelated` for smooth art. If the game is listed in `site/plant-offline.js`, add new files there too.
6. **Check it in the browser** at phone width and desktop, still and mid-animation, with the console open. Tiny sprites often relied on their own pixel size, so confirm that larger art is not cropped.

Plant sprites: `art/plant-sprites.json` makes one 96 px pixel sprite per plant in `art/plant-sprites/`; run `python scripts/plant_sprites.py` afterwards to pack them into the sheet the game loads. Look for sprites with a pale box behind them, which means the sheet was not really transparent. `art/plant-tops.json` is the same set seen from above, in `art/plant-tops/`; the same script packs it. `art/plant-overhead.json` holds the ground under the overhead view and the four seasonal property maps; summer, autumn and winter are redrawn from `map0` so the buildings stay under their pins. `art/plant-trails.json` holds the Trails maps, one per route and season (`trail<route>-<season>`), redrawn from each route's spring map the same way so the landmarks stay by their labels.

ID items (tools, pests, weeds, wood and so on): `art/id-items.json` makes one 128 px sprite per art key of `identart.mjs` in `art/id-items/`; run `python scripts/id_sprites.py` afterwards. An item with no picture falls back to its drawn illustration. The image filter sometimes refuses a harmless sheet: ask again with `--single`.

New games: `art/` manifests are not published; only `site/` is. If Codex is not found, set `CODEX_BIN` to its executable.
