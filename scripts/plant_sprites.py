"""Pack art/plant-sprites/*.webp into the one sheet Acquire All the Plants loads.

Run after changing any sprite:  python scripts/plant_sprites.py
Each plant is set on the bottom edge of its 96 px cell so it stands on the ground.
"""
import json
from pathlib import Path
from PIL import Image

root = Path(__file__).resolve().parent.parent
game, cell, across = root / 'site/games/acquire-all-the-plants', 96, 24
files = sorted((root / 'art/plant-sprites').glob('*.webp'))
sheet = Image.new('RGBA', (cell * across, cell * -(-len(files) // across)))
for i, path in enumerate(files):
    art = Image.open(path).convert('RGBA')
    art = art.crop(art.getchannel('A').point(lambda a: 255 if a > 40 else 0).getbbox())
    sheet.paste(art, (i % across * cell + (cell - art.width) // 2, i // across * cell + cell - art.height))
sheet.save(game / 'sprites.webp', quality=88, alpha_quality=90, method=6)
order = json.dumps([p.stem for p in files], separators=(',', ':'))
(game / 'sprites.mjs').write_text('// Written by scripts/plant_sprites.py: plant ids in sheet order, 24 across.\nexport const order=' + order + ';\n', encoding='utf-8', newline='\n')
print(len(files), 'sprites', (game / 'sprites.webp').stat().st_size // 1024, 'KB')
