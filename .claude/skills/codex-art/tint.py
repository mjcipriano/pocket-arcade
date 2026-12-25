"""Split art painted with a magenta key into neutral shading plus a mask the game can colour.

  python tint.py site/games/spending-all-my-money/art/items                # split whatever is still magenta
  python tint.py site/games/spending-all-my-money/art/items --proof p.png  # and save a sheet in mixed inks

name.webp keeps the picture with its magenta parts turned grey; name-m.webp holds the mask in its alpha.
In the page, lay a layer with the ink as background-color over the picture, using name-m.webp as its
mask-image and mix-blend-mode: multiply. Files with no magenta left are skipped, so it is safe to run
again after redoing one image.
"""
import argparse
from concurrent.futures import ProcessPoolExecutor
from pathlib import Path
from PIL import Image, ImageChops

clip = lambda v: 0 if v < 0 else 1 if v > 1 else v


def split(path, wide=False):
    art = Image.open(path).convert('RGBA')
    pixels, seen = list(art.getdata()), []
    for r, g, b, a in pixels:
        top = max(r, b)
        if a < 8 or top < 4:
            seen.append((0, 0, top))
            continue
        strength = max(0, min(r, b) - g) / top
        # Painted magenta drifts toward crimson in the light and violet in the shade, so judge by hue:
        # 1 is pure magenta; the ramps end near crimson on one side and blue-violet on the other.
        lean = (min(r, b) - g) / (top - g) if top > g else 0
        hue = clip((lean - (.02 if wide else .2)) / .15) if r >= b else clip((lean - .4) / .2)
        member = clip((strength - .03) / .09) * hue
        seen.append((member, strength, top))
    solid = sorted(t for (m, s, t), p in zip(seen, pixels) if m > .8 and s > .5 and p[3] > 128)
    if len(solid) < 60:
        return None
    # Bring the painted mid-tone up near white so the ink, not the magenta, sets the final brightness.
    lift = 240 / solid[len(solid) * 6 // 10]
    out, mask = [], []
    for (member, strength, top), (r, g, b, a) in zip(seen, pixels):
        shade = min(255, top * lift) * member
        out.append(tuple(round(c * (1 - member) + shade) for c in (r, g, b)) + (a,))
        mask.append(round(member * min(1, strength / .6) * a))
    art.putdata(out)
    art.save(path, quality=86, method=4)
    layer = Image.new('L', art.size)
    layer.putdata(mask)
    side = Image.new('RGBA', art.size, 'white')
    side.putalpha(layer)
    side.save(path.with_name(path.stem + '-m.webp'), quality=50, alpha_quality=80, method=4)
    return path.stem


def proof(names, target, inks):
    """Every picture in a different ink, to check by eye."""
    cell, across = 128, 12
    sheet = Image.new('RGB', (cell * across, cell * -(-len(names) // across)), '#fbf5e6')
    for i, path in enumerate(names):
        art, side = Image.open(path).convert('RGBA'), path.with_name(path.stem + '-m.webp')
        if side.exists():
            tinted = ImageChops.multiply(art.convert('RGB'), Image.new('RGB', art.size, inks[i % len(inks)]))
            both = Image.composite(tinted, art.convert('RGB'), Image.open(side).convert('RGBA').getchannel('A'))
            both.putalpha(art.getchannel('A'))
            art = both
        art = art.resize((cell, cell), Image.LANCZOS)
        sheet.paste(art, (i % across * cell, i // across * cell), art)
    sheet.save(target)


if __name__ == '__main__':
    args = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    args.add_argument('folder', type=Path)
    args.add_argument('--proof', type=Path, help='also save a contact sheet in mixed inks')
    args.add_argument('--wide', nargs='+', default=[], help='names whose key drifted into crimson, leaving pink specks')
    args.add_argument('--inks', nargs='+', default=['#283646', '#e6ddc4', '#63724b', '#b87254', '#38758b', '#85577d', '#cc941e', '#a64147'])
    args = args.parse_args()
    names = sorted((p for p in args.folder.glob('*.webp') if not p.stem.endswith('-m')), key=lambda p: (len(p.stem), p.stem))
    with ProcessPoolExecutor(4) as pool:
        done = [n for n in pool.map(split, names, [p.stem in args.wide for p in names]) if n]
    print('split %d: %s' % (len(done), ' '.join(done)))
    if args.proof:
        proof(names, args.proof, args.inks)
