"""Pack art/id-items/*.webp into the sheets Acquire All the Plants loads for identification items.

Run after changing any picture:  python scripts/id_sprites.py
Items keep the manifest's order, which groups families, so a sheet holds related pictures.
"""
import json
from pathlib import Path
from PIL import Image

root = Path(__file__).resolve().parent.parent
game, cell, across, per = root / 'site/games/acquire-all-the-plants', 128, 10, 100
images = json.loads((root / 'art/id-items.json').read_text('utf-8'))['images']
made = [(name, spec['key']) for name, spec in images.items() if (root / 'art/id-items' / (name + '.webp')).exists()]
(game / 'items').mkdir(exist_ok=True)
total = 0
for start in range(0, len(made), per):
    part = made[start:start + per]
    sheet = Image.new('RGBA', (cell * across, cell * -(-len(part) // across)))
    for i, (name, _) in enumerate(part):
        sheet.paste(Image.open(root / 'art/id-items' / (name + '.webp')).convert('RGBA'), (i % across * cell, i // across * cell))
    out = game / 'items' / ('items%d.webp' % (start // per))
    sheet.save(out, quality=86, alpha_quality=90, method=6)
    total += out.stat().st_size
order = json.dumps([key for _, key in made], separators=(',', ':'))
(game / 'itemsheets.mjs').write_text('// Written by scripts/id_sprites.py: art keys in sheet order, 100 to a sheet, 10 across.\nexport const order=' + order + ';\n', encoding='utf-8', newline='\n')
print(len(made), 'of', len(images), 'pictures', total // 1024, 'KB')
