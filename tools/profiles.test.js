import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { parseCube, render, catalogue, sourceUrl, select, maxBytes } from '../profiles.js';

const two = 'LUT_3D_SIZE 2\n';
const rows = ['0 0 0','1 0 0','0 1 0','1 1 0','0 0 1','1 0 1','0 1 1','1 1 1'];
const identity = two + rows.join('\n');

test('red changes fastest, channels interpolate independently and alpha survives', () => {
  const cube = parseCube('TITLE "test"\r\nDOMAIN_MIN 0 0 0\nDOMAIN_MAX 1 1 1\n'+identity+' # white');
  const src = new Uint8ClampedArray([0,0,0,1, 255,1,0,123, 43,192,24,255, 255,255,255,255]);
  const result = src.slice();
  render(result, result, cube);
  assert.deepEqual(result, src);
  const reversed = parseCube(two + rows.slice().reverse().join('\n'));
  render(src, result, reversed);
  assert.deepEqual([...result], [255,255,255,1, 0,254,255,123, 212,63,231,255, 0,0,0,255]);
});

test('rejects corrupt tables, excessive grids and unsupported domains', () => {
  for (const text of ['', two, identity+'\n1 1 1', identity.replace('0 0 0','NaN 0 0'),
    'LUT_3D_SIZE 130', 'LUT_1D_SIZE 3', 'DOMAIN_MAX 255 255 255\n'+identity]) {
    assert.throws(() => parseCube(text));
  }
});

test('discovers categories and encodes special characters in raw URLs', () => {
  const blob = path => ({ type: 'blob', sha: 'abc', path });
  const items = catalogue({ tree: [
    blob('B&W/Ink_#1.cube'), blob('B&W/Paper.CUBE'), blob('New/Sky.cube'),
    blob('X/Preset.lumafell'), blob('top.cube'), blob('nested/folder/x.cube'),
    { ...blob('X/Large.cube'), size: maxBytes + 1 }
  ] });
  assert.deepEqual(items.map(x => x.name), ['Ink #1','Sky','Paper']);
  assert.deepEqual(select(items, 'B&W', '  INK  '), [items[0]]);
  assert.match(sourceUrl(items[0]), /main\/B%26W\/Ink_%231\.cube\?v=abc$/);
  assert.throws(() => catalogue({ truncated: true, tree: [] }));
});

test('fallback has distinct, valid profile paths', async () => {
  const data = JSON.parse(await readFile(new URL('../catalogue.json', import.meta.url), 'utf8'));
  const items = catalogue(data);
  assert.ok(items.length);
  assert.equal(new Set(items.map(x => x.path)).size, data.tree.length);
  for (const item of items) assert.match(item.sha, /^[a-f0-9]{40}$/);
});
