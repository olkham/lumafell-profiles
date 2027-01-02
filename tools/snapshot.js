// Refresh fallback from the public tree or a local copy of its JSON. Run from gh-pages.
import { readFile, writeFile } from 'node:fs/promises';
import { catalogue, indexUrl } from '../profiles.js';

const tree = process.argv[2]
  ? JSON.parse(await readFile(process.argv[2], 'utf8'))
  : await (await fetch(indexUrl)).json();
const items = catalogue(tree);
if (!items.length) throw new Error('Empty catalogue');
const entries = items.map(({ path, sha }) => ({ path, sha, type: 'blob' }));
await writeFile(new URL('../catalogue.json', import.meta.url), JSON.stringify({ tree: entries }, null, 2) + '\n');
console.log('Saved', entries.length, 'profile paths and blob hashes.');
