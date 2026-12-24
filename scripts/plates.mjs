// Lists the painted card plates so Decked Out Garden knows which cards have one.
// Run after adding or removing files in site/games/decked-out-garden/plates/.
import {readdir, writeFile} from 'node:fs/promises';
const folder = new URL('../site/games/decked-out-garden/plates/', import.meta.url);
const ids = (await readdir(folder)).filter(f => f.endsWith('.webp')).map(f => f.slice(0,-5)).sort();
await writeFile(new URL('index.mjs',folder), '// Written by scripts/plates.mjs.\nexport const plates=new Set(' + JSON.stringify(ids) + ');\n');
console.log(ids.length + ' plates');
