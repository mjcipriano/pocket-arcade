# Decked Out Garden card art

One file per card set. Each holds the set's shared `style` and, under `images`, a written description for every card, keyed by the card's id in the game. These descriptions are the source for the painted plates in `site/games/decked-out-garden/plates/`, and can be reused with any illustrator or image tool.

| File | Set | Style |
|---|---|---|
| studio.json | Cut Flower Studio | Dutch still-life oil painting |
| glass.json | Glasshouse Collection | Botanical gouache |
| nursery.json | Nursery Row | Antique catalogue chromolithograph |
| wood.json | Eastern Woodland | Hand-coloured engraving with bark study |
| south.json | Southern Gardens | Florida travel poster |
| west.json | Western Forest | Shin-hanga woodblock print |
| shed.json | Potting Shed | Vintage trade-catalogue plate |

Cards for a whole genus name the one species to depict ("depict ...").

To redo cards, edit their descriptions, then run:

    python .claude/skills/codex-art/codex_art.py art/deck/wood.json --only T38 T60 --force --single
    node scripts/plates.mjs

`--single` gives each card its own request, which suits corrections. Without it, cards are made four to a sheet, using a quarter of the image allowance.

## Interface art

These go to `site/games/decked-out-garden/ui/`, not `plates/`, so they do not need `plates.mjs`. Every `ui/` file the game uses is also listed in `site/plant-offline.js`.

| File | Makes |
|---|---|
| scenes.json | The three painted match gardens. Each has one bed per third, because the game shows a third behind each bed. |
| packs.json | Seed packets (blank paper at the bottom holds the name) and card backs |
| icons.json | Navigation, set and match icons, sixteen to a request |
| moments.json | Win, loss, promotion and finished-set art |
| rivals.json | Rival and judge portraits |

If a cut picture shows a sliver of its neighbour, the sheet was drawn off centre. Cut it again from the original named in the run's output instead of paying for a new one.
