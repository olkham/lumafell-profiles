import { catalogue, sourceUrl, indexUrl, maxBytes, parseCube, render } from './profiles.js';

async function request(url, timeout) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeout);
  try {
    const res = await fetch(url, { signal: controller.signal, credentials: 'omit' });
    if (!res.ok || Number(res.headers.get('Content-Length')) > maxBytes) throw new Error('File unavailable');
    const blob = await res.blob();
    if (blob.size > maxBytes) throw new Error('File too large');
    return blob;
  } finally {
    clearTimeout(timer);
  }
}

export async function listProfiles() {
  try {
    const tree = JSON.parse(await (await request(indexUrl, 5500)).text());
    return { items: catalogue(tree), fallback: false };
  } catch {
    const tree = JSON.parse(await (await request('./catalogue.json', 5500)).text());
    return { items: catalogue(tree), fallback: true };
  }
}

// Reuse the unmodified download for the thumbnail, detail view and save action.
const files = new Map(), pending = new Map();
let total = 0;
export async function fetchCube(item) {
  const key = item.path;
  if (files.has(key)) return files.get(key);
  if (pending.has(key)) return pending.get(key);
  const loading = request(sourceUrl(item), 20000).then(blob => {
    while (total + blob.size > 16 * 1024 * 1024 && files.size) {
      const first = files.keys().next().value;
      total -= files.get(first).size;
      files.delete(first);
    }
    total += blob.size;
    files.set(key, blob);
    return blob;
  }).finally(() => pending.delete(key));
  pending.set(key, loading);
  return loading;
}

let worker, serial = 0;
const jobs = new Map();
try {
  worker = new Worker('./worker.js', { type: 'module' });
  worker.onmessage = ({ data }) => {
    const job = jobs.get(data.id);
    if (data.error) job.reject(new Error('Invalid table'));
    else job.resolve(data.pixels);
    jobs.delete(data.id);
  };
  worker.onerror = () => {
    worker.terminate();
    worker = null;
    for (const job of jobs.values()) job.resolve(null);
    jobs.clear();
  };
} catch {
  // Older browsers can still run the same renderer on the main thread.
}

export async function preview(item, input) {
  const blob = await fetchCube(item);
  let pixels;
  if (worker) {
    const id = ++serial;
    pixels = await new Promise((resolve, reject) => {
      jobs.set(id, { resolve, reject });
      worker.postMessage({ id, sha: item.sha, blob, pixels: input.data });
    });
  }
  if (!pixels) {
    const table = parseCube(await blob.text());
    pixels = new Uint8ClampedArray(input.data.length);
    render(input.data, pixels, table);
  }
  return new ImageData(pixels, input.width, input.height);
}
