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
