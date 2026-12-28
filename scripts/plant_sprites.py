"""Pack the plant sprites into the sheets Acquire All the Plants loads.

Run after changing any sprite:  python scripts/plant_sprites.py
art/plant-sprites (side view) becomes sprites.webp, each plant set on the bottom edge of its
96 px cell so it stands on the ground. art/plant-tops (seen from above) becomes tops.webp, centred.
Both sheets use the same plant order.
"""
import json
from pathlib import Path
from PIL import Image

root = Path(__file__).resolve().parent.parent
game, cell, across = root / 'site/games/acquire-all-the-plants', 96, 24
ids = sorted(p.stem for p in (root / 'art/plant-sprites').glob('*.webp'))


def pack(folder, target, ground):
    sheet = Image.new('RGBA', (cell * across, cell * -(-len(ids) // across)))
    for i, name in enumerate(ids):
        art = Image.open(root / 'art' / folder / (name + '.webp')).convert('RGBA')
        art = art.crop(art.getchannel('A').point(lambda a: 255 if a > 40 else 0).getbbox())
        down = cell - art.height if ground else (cell - art.height) // 2
        sheet.paste(art, (i % across * cell + (cell - art.width) // 2, i // across * cell + down))
    sheet.save(game / target, quality=88, alpha_quality=90, method=6)
    print(target, len(ids), 'sprites', (game / target).stat().st_size // 1024, 'KB')


pack('plant-sprites', 'sprites.webp', True)
pack('plant-tops', 'tops.webp', False)
order = json.dumps(ids, separators=(',', ':'))
(game / 'sprites.mjs').write_text('// Written by scripts/plant_sprites.py: plant ids in sheet order, 24 across.\nexport const order=' + order + ';\n', encoding='utf-8', newline='\n')
