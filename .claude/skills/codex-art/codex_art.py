"""Ask the signed-in Codex app for images and save them as game-ready files.

  python codex_art.py art/xeno-vault.json                 # make whatever is missing
  python codex_art.py art/xeno-vault.json --only oracle --force
Needs: Codex signed in with ChatGPT (no API key), Python 3.9+, Pillow.
"""
import argparse, concurrent.futures as cf, glob, json, os, shutil, subprocess, sys, tempfile, time
from pathlib import Path
from PIL import Image, ImageChops, ImageFilter

HOME = Path(os.environ.get('CODEX_HOME', Path.home() / '.codex'))


def find_codex():
    """The desktop app keeps its CLI off PATH, in a folder renamed on every update."""
    if os.environ.get('CODEX_BIN'):
        return os.environ['CODEX_BIN']
    app = glob.glob(os.path.join(os.environ.get('LOCALAPPDATA', '-'), 'OpenAI/Codex/bin/*/codex.exe'))
    code = glob.glob(str(Path.home() / '.vscode/extensions/openai.chatgpt-*/bin/*/codex*'))
    code = [p for p in code if Path(p).name in ('codex', 'codex.exe')]
    for found in (app, code):
        if found:
            return max(found, key=os.path.getmtime)
    return shutil.which('codex') or sys.exit('Codex not found. Install it or set CODEX_BIN.')


def request(codex, prompt, refs, timeout):
    """Run one Codex turn and return the image it saved. Codex gets a read-only sandbox."""
    with tempfile.TemporaryDirectory() as empty:
        cmd = [codex, 'exec', '--json', '--ephemeral', '--ignore-user-config', '--skip-git-repo-check',
               '-s', 'read-only', '-C', empty, '-c', 'model_reasoning_effort=low']
        for ref in refs:
            cmd += ['-i', str(ref)]
        run = subprocess.run(cmd + ['-'], input=prompt, capture_output=True, text=True,
                             encoding='utf-8', errors='replace', timeout=timeout)
    thread, notes = None, []
    for line in run.stdout.splitlines():
        try:
            event = json.loads(line)
        except ValueError:
            continue
        thread = event.get('thread_id', thread)
        item = event.get('item') or {}
        if item.get('type') == 'agent_message':
            notes.append(item.get('text', ''))
        elif 'error' in event.get('type', '') or 'failed' in event.get('type', ''):
            notes.append(json.dumps(event))
    images = list((HOME / 'generated_images' / thread).glob('*.png')) if thread else []
    if not images:
        raise RuntimeError('no image (exit %s): %s' % (run.returncode, ' | '.join(notes)[-600:] or run.stderr[-600:]))
    return max(images, key=os.path.getmtime)


def finish(source, target, width, height, transparent, pad):
    """Trim and centre a cutout, or centre-crop a scene, then save at game size."""
    image = source if isinstance(source, Image.Image) else Image.open(source).convert('RGBA')
    alpha = image.getchannel('A')
    if transparent:
        if alpha.getextrema()[0] > 24:
            raise RuntimeError('asked for transparency but the image is opaque: %s' % source)
        # Clear the near-invisible haze models leave behind; it defeats trimming and dirties the edges.
        alpha = alpha.point(lambda a: max(0, a - 24) * 255 // 231)
        image.putalpha(alpha)
        image = image.crop(alpha.getbbox())
        room = (round(width * (1 - 2 * pad)), round(height * (1 - 2 * pad)))
        scale = min(room[0] / image.width, room[1] / image.height)
        image = image.resize((max(1, round(image.width * scale)), max(1, round(image.height * scale))), Image.LANCZOS)
        out = Image.new('RGBA', (width, height))
        out.paste(image, ((width - image.width) // 2, (height - image.height) // 2))
    else:
        scale = max(width / image.width, height / image.height)
        image = image.resize((max(width, round(image.width * scale)), max(height, round(image.height * scale))), Image.LANCZOS)
        left, top = (image.width - width) // 2, (image.height - height) // 2
        out = image.crop((left, top, left + width, top + height)).convert('RGB')
    target.parent.mkdir(parents=True, exist_ok=True)
    out.save(target, **({'quality': 86, 'method': 6} if target.suffix == '.webp' else {}))


def seam(sheet, axis):
    """Where two panels really meet. Models draw the seam a little off centre, so look for it."""
    grey = sheet.convert('L')
    if axis == 'x':
        grey = grey.transpose(Image.TRANSPOSE)
    grey = grey.resize((200, grey.height), Image.BOX)
    middle, reach, px = grey.height // 2, grey.height // 21, grey.load()
    # Share of the line that changes sharply: a seam does so along most of its length, a leaf edge does not.
    def edge(y):
        return sum(abs(px[x, y + 1] - px[x, y - 2]) > 9 for x in range(200)) / 200
    near = max(range(middle - 3, middle + 4), key=edge)
    if edge(near) > .4:
        return near
    best = max(range(middle - reach, middle + reach), key=lambda y: (edge(y), -abs(y - middle)))
    return best if edge(best) > .6 else middle


def cutouts(sheet, grid):
    """Cut a transparent sheet around its objects, since they often lean over the straight cell lines."""
    small = 4
    w, h = sheet.width // small, sheet.height // small
    solid = sheet.getchannel('A').resize((w, h), Image.BOX).point(lambda a: 255 if a > 24 else 0)
    px, owner, seen = solid.load(), Image.new('L', (w, h), 255), bytearray(w * h)
    put = owner.load()
    for start in range(w * h):
        if seen[start] or not px[start % w, start // w]:
            continue
        seen[start], blob = 1, [start]
        for at in blob:
            x, y = at % w, at // w
            for nx, ny in ((x - 1, y), (x + 1, y), (x, y - 1), (x, y + 1)):
                if 0 <= nx < w and 0 <= ny < h and px[nx, ny] and not seen[ny * w + nx]:
                    seen[ny * w + nx] = 1
                    blob.append(ny * w + nx)
        xs, ys = [i % w for i in blob], [i // w for i in blob]
        wide = max(max(xs) - min(xs), max(ys) - min(ys)) > 1.5 * w / grid
        home = (min(xs) + max(xs)) * grid // (2 * w) + grid * ((min(ys) + max(ys)) * grid // (2 * h))
        for x, y in zip(xs, ys):
            # Two objects that touch can only be parted along the cell line.
            put[x, y] = x * grid // w + grid * (y * grid // h) if wide else home
    out = []
    for i in range(grid * grid):
        mine = owner.point(lambda v: 255 if v == i else 0).filter(ImageFilter.MaxFilter(3)).resize(sheet.size, Image.NEAREST)
        cell = sheet.copy()
        cell.putalpha(ImageChops.multiply(sheet.getchannel('A'), mine))
        out.append(cell)
    return out


def cells(source, grid=2, clear=False):
    """Cut a sheet into its panels, trimming a little so neighbours never bleed in."""
    sheet = Image.open(source).convert('RGBA')
    if clear:
        # Check before cutting: the cut adds transparency of its own and would hide a solid backdrop.
        if sum(sheet.getchannel('A').histogram()[25:]) > .9 * sheet.width * sheet.height:
            raise RuntimeError('asked for transparency but the sheet is opaque: %s' % source)
        return cutouts(sheet, grid)
    if grid != 2:
        w, h = sheet.width / grid, sheet.height / grid
        return [sheet.crop((round(x * w), round(y * h), round((x + 1) * w), round((y + 1) * h)))
                for y in range(grid) for x in range(grid)]
    x, y, trim = seam(sheet, 'x'), seam(sheet, 'y'), round(sheet.width * .006)
    out = []
    for top, bottom in ((0, y), (y, sheet.height)):
        for left, right in ((0, x), (x, sheet.width)):
            out.append(sheet.crop((left + trim, top + trim, right - trim, bottom - trim)))
    return out


def recut(log, manifest):
    """Cut sheets again from the originals named in a run's saved output."""
    spec = json.loads(Path(manifest).read_text('utf-8'))
    for line in Path(log).read_text('utf-8', errors='replace').splitlines():
        if line.startswith('made ') and 'original: ' in line:
            left, source = line.split('  original: ')
            names = [n for n in left.split()[1:] if n in spec['images']]
            grid, clear = spec.get('grid', 2), spec['defaults'].get('transparent', True)
            if len(names) == grid * grid:
                for name, panel in zip(names, cells(source.strip(), grid, clear)):
                    target = Path(manifest).resolve().parent / spec['out'] / (name + '.webp')
                    finish(panel, target, *spec['defaults']['size'], clear, .03 if clear else 0)


def main():
    args = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    args.add_argument('manifest', type=Path)
    args.add_argument('--only', nargs='+', help='image names to make')
    args.add_argument('--force', action='store_true', help='replace files that already exist')
    args.add_argument('--single', action='store_true', help='ignore "sheet" and give each image its own request')
    args.add_argument('--jobs', type=int, default=8, help='requests at once (default 8)')
    args.add_argument('--timeout', type=int, default=300, help='seconds allowed per image')
    args = args.parse_args()
    sys.stdout.reconfigure(encoding='utf-8')
    spec = json.loads(args.manifest.read_text('utf-8'))
    base = args.manifest.resolve().parent
    wanted = spec['images']
    unknown = set(args.only or []) - set(wanted)
    if unknown:
        sys.exit('Not in the manifest: ' + ', '.join(sorted(unknown)))
    codex = find_codex()

    def make(name):
        job = {**spec.get('defaults', {}), **wanted[name]}
        target = (base / spec['out'] / (name + '.' + job.get('format', 'webp'))).resolve()
        if target.exists() and not args.force:
            return 'kept   %s (exists; use --force to replace)' % name
        refs = [(base / r).resolve() for r in job.get('refs', [])]
        missing = [str(r) for r in refs if not r.exists()]
        if missing:
            raise RuntimeError('missing reference ' + ', '.join(missing))
        width, height = job.get('size', [256, 256])
        clear = job.get('transparent', True)
        shape = 'square' if width == height else 'landscape' if width > height else 'portrait'
        prompt = '\n'.join(filter(None, [
            'Call the built-in image_gen tool exactly once, then reply DONE. Do not run commands or copy files.',
            'Image: ' + job['prompt'],
            'Style: ' + spec['style'] if spec.get('style') else '',
            job.get('refs_note', 'The attached images are style references only. Match their rendering, not their subject.') if refs else '',
            'Composition: %s, shown in a game at %dx%d pixels.' % (shape, width, height),
            'Background: genuinely transparent alpha, no backdrop, floor or cast shadow.' if clear else '',
            'No text, letters, logos or watermark.']))
        began = time.time()
        source = request(codex, prompt, refs, args.timeout)
        finish(source, target, width, height, clear, job.get('pad', .03))
        return 'made   %s  %.0fs  %d KB  original: %s' % (name, time.time() - began, target.stat().st_size // 1024, source)

    def make_sheet(names):
        """A grid of same-size images from one request, to use less of the allowance."""
        jobs = [{**spec.get('defaults', {}), **wanted[n]} for n in names]
        width, height = jobs[0].get('size', [256, 256])
        clear = jobs[0].get('transparent', True)
        spots = ('Top left', 'Top right', 'Bottom left', 'Bottom right') if grid == 2 else [
            'Row %d column %d' % (y + 1, x + 1) for y in range(grid) for x in range(grid)]
        prompt = '\n'.join([
            'Call the built-in image_gen tool exactly once, then reply DONE. Do not run commands or copy files.',
            'Image: one square image on a genuinely transparent background holding %d separate objects in an exact %d by %d grid of '
            'equal invisible cells. Every object is the same size, centred in its cell, with wide empty space around it and '
            'nothing touching a neighbour. No backdrop, grid lines or cast shadows.' % (grid * grid, grid, grid) if clear else
            'Image: one square image divided into an exact 2 by 2 grid of four equal square panels that meet edge to edge at the '
            'exact centre lines, with no gutters, borders or frames. Each panel is a separate, complete illustration in the same '
            'style. Nothing crosses from one panel into another, and each subject is centred and fully inside its own panel.',
            *('%s panel: %s' % (spot, job['prompt']) for spot, job in zip(spots, jobs)),
            'Style for every panel: ' + spec['style'],
            'No text, letters, labels, logos or watermark.'])
        began = time.time()
        source = request(codex, prompt, [], args.timeout)
        for name, job, panel in zip(names, jobs, cells(source, grid, clear)):
            target = (base / spec['out'] / (name + '.' + job.get('format', 'webp'))).resolve()
            finish(panel, target, width, height, clear, job.get('pad', .03) if clear else 0)
        return 'made   %s  %.0fs  original: %s' % (' '.join(names), time.time() - began, source)

    names, sheets, grid = list(args.only or wanted), [], spec.get('grid', 2)
    per = grid * grid
    if spec.get('sheet') and not args.single:
        todo = [n for n in names if args.force or not (base / spec['out'] / (n + '.webp')).exists()]
        full = len(todo) - len(todo) % per
        sheets, names = [todo[i:i + per] for i in range(0, full, per)], todo[full:]
        print('%d sheets of %d, %d single' % (len(sheets), per, len(names)), flush=True)

    failed = 0
    with cf.ThreadPoolExecutor(max(1, args.jobs)) as pool:
        tasks = {pool.submit(make, n): n for n in names}
        tasks.update({pool.submit(make_sheet, group): ' '.join(group) for group in sheets})
        for task in cf.as_completed(tasks):
            try:
                print(task.result(), flush=True)
            except Exception as error:
                failed += 1
                print('FAILED %s: %s' % (tasks[task], error), flush=True)
    sys.exit(1 if failed else 0)


if __name__ == '__main__':
    main()
