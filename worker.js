import { parseCube, render } from './profiles.js';

// Keep table parsing and full-frame pixel work off the UI thread.
const tables = new Map();
let bytes = 0;
self.onmessage = async ({ data: { id, sha, blob, pixels } }) => {
  try {
    let table = tables.get(sha);
    if (!table) {
      table = parseCube(await blob.text());
      const size = table.data.byteLength;
      while (bytes + size > 12 * 1024 * 1024 && tables.size) {
        const key = tables.keys().next().value;
        bytes -= tables.get(key).data.byteLength;
        tables.delete(key);
      }
      if (size <= 12 * 1024 * 1024) {
        tables.set(sha, table);
        bytes += size;
      }
    }
    render(pixels, pixels, table);
    self.postMessage({ id, pixels }, [pixels.buffer]);
  } catch {
    self.postMessage({ id, error: true });
  }
};
