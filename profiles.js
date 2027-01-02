// Shared by the gallery, the optional catalogue snapshot tool and the tests.
export const repo = 'olkham/lumafell-profiles';
export const indexUrl = 'https://api.github.com/repos/' + repo + '/git/trees/main?recursive=1';
export const maxBytes = 10 * 1024 * 1024;
const compare = new Intl.Collator('en', { numeric: true, sensitivity: 'base' }).compare;

export function catalogue(tree) {
  if (tree.truncated || !Array.isArray(tree.tree)) throw new Error('Incomplete catalogue');
  const items = [];
  for (const { path, type, sha, size } of tree.tree) {
    if (type !== 'blob' || !/^[^/.][^/]*\/[^/]+\.cube$/i.test(path) || size > maxBytes) continue;
    const [folder, file] = path.split('/');
    items.push({
      path, sha,
      category: folder.replace(/_/g, ' '),
      name: file.slice(0, -5).replace(/_/g, ' ')
    });
  }
  // Show a mix of categories on the first screen, even as new files arrive.
  const groups = new Map();
  items.sort((a, b) => compare(a.name, b.name));
  for (const item of items) {
    if (!groups.has(item.category)) groups.set(item.category, []);
    groups.get(item.category).push(item);
  }
  const categories = [...groups.keys()].sort(compare);
  const mixed = [];
  for (let i = 0; mixed.length < items.length; i++) {
    for (const key of categories) {
      if (groups.get(key)[i]) mixed.push(groups.get(key)[i]);
    }
  }
  return mixed;
}

export function sourceUrl(item, revision = 'main') {
  const path = item.path.split('/').map(encodeURIComponent).join('/');
  return 'https://raw.githubusercontent.com/' + repo + '/' + revision + '/' + path + '?v=' + item.sha;
}

export function select(items, category, text) {
  const query = text.toLowerCase().trim().split(/\s+/);
  return items.filter(p => (!category || p.category === category)
    && query.every(word => (p.name + ' ' + p.category).toLowerCase().includes(word)));
}

export function parseCube(text) {
  let size, data, cursor = 0;
  const invalid = () => { throw new Error('Invalid or unsupported sRGB .cube'); };
  for (let pos = 0; pos < text.length;) {
    const end = text.indexOf('\n', pos);
    let line = text.slice(pos, end === -1 ? text.length : end);
    pos = end === -1 ? text.length : end + 1;
    const hash = line.indexOf('#');
    if (hash !== -1) line = line.slice(0, hash);
    line = line.trim();
    if (!line || /^TITLE\s/i.test(line)) continue;
    const parts = line.split(/\s+/);
    if (parts[0] === 'LUT_3D_SIZE') {
      size = Number(parts[1]);
      if (data || parts.length !== 2 || !Number.isInteger(size) || size < 2 || size > 129) invalid();
      data = new Float32Array(3 * size ** 3);
      continue;
    }
    if (parts[0] === 'DOMAIN_MIN' || parts[0] === 'DOMAIN_MAX') {
      const expected = parts[0] === 'DOMAIN_MIN' ? 0 : 1;
      if (parts.length !== 4 || parts.slice(1).some(x => Number(x) !== expected)) invalid();
      continue;
    }
    if (!data || parts.length !== 3 || cursor >= data.length) invalid();
    for (let k = 0; k < 3; k++) {
      const x = Number(parts[k]);
      if (!Number.isFinite(x)) invalid();
      data[cursor++] = 255 * Math.max(0, Math.min(1, x));
    }
  }
  if (!data || cursor !== data.length) invalid();
  return { size, data };
}

// Trilinear interpolation in display sRGB. Rows run red first, then green, then blue.
export function render(src, dst, { size, data }) {
  const row = 3 * size, plane = row * size, scale = (size - 1) / 255;
  for (let i = 0; i < src.length; i += 4) {
    const r = src[i] * scale, g = src[i+1] * scale, b = src[i+2] * scale;
    const ri = Math.min(size-2, r|0), gi = Math.min(size-2, g|0), bi = Math.min(size-2, b|0);
    const x = r-ri, y = g-gi, z = b-bi;
    const base = ri*3 + gi*row + bi*plane;
    const c00 = (1-y)*(1-z), c01 = y*(1-z), c10 = (1-y)*z, c11 = y*z;
    for (let k = 0; k < 3; k++) {
      const a = base+k, h = a+3;
      const lo = data[a]*c00 + data[a+row]*c01 + data[a+plane]*c10 + data[a+plane+row]*c11;
      const hi = data[h]*c00 + data[h+row]*c01 + data[h+plane]*c10 + data[h+plane+row]*c11;
      dst[i+k] = lo + x*(hi-lo);
    }
    dst[i+3] = src[i+3];
  }
}
