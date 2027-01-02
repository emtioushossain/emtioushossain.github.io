// Downloads the speech recognition files and keeps them in the browser's Cache API.
// Models come from Hugging Face, or from this site's copy in public/asr/ when that fails: the bytes are the same.
// They arrive in pieces, each cached on its own, so moving to another page mid-download loses one piece at most.
const HF = 'https://huggingface.co/TelegramMessenger/TinyASR/resolve/cff162d1ec1a8cd3bd18ad1ac893c5718f9a4f98/models/';
const CACHE = 'asr';
const PIECE = 4 * 1024 * 1024;
const STALL = 10_000; // ms without data before giving up on a source

const FILES = {
  'en.tzf.gz': { size: 35370459, sha: '90099a89382206519d84202a902d818cac6779187932e2b1f4571c48ba314574', hf: true },
  'bn.tzf.gz': { size: 35834382, sha: 'acf676cdf33b97072f83224a5af7af105f1a4d86d7e448b6a4afc5d387cba791', hf: true },
  'silero_vad.onnx.gz': { size: 1936861, sha: '4f4fd094f7d05a852d037c5c190c91fd2c0b87047f4f788da63ad7322e7fbc13', hf: true },
  'tinyasr-relaxed.wasm': { size: 1012675, sha: 'e153915b0398af07b7c86c4335186bb874a1e2923022d00ced53fc6175411074', hf: false },
  'tinyasr.wasm': { size: 1017517, sha: 'db364aff66b3dfee701b678f1e87f44bdf838897ad719aa4cbd183fc2509cbeb', hf: false },
};
// The site's copies drop the .gz from their names (they are still gzipped): download managers such as IDM take over
// requests for .gz files, and some servers label them as compressed, so the browser would unpack them too early.
const local = (name: string) => `/asr/${name.replace(/\.gz$/, '')}`;
export type FileName = keyof typeof FILES;
export const sizeOf = (name: FileName) => FILES[name].size;

const key = (name: FileName, part: number | 'done') => `/asr/${name}?sha=${FILES[name].sha}&part=${part}`;
// Cache storage can be blocked or full. Then the files only live in memory.
const openCache = () => caches.open(CACHE).catch(() => null);
const put = (c: Cache | null, k: string, body: Uint8Array<ArrayBuffer> | string) => c?.put(k, new Response(body)).catch(() => {});

let hfDown = false; // once Hugging Face fails, the rest of this page's downloads use the site's copy

// `whole`: ask for the full file, not a range. GitHub Pages compresses .wasm, and a range would then count compressed bytes.
// No HTTP cache: the pieces are kept here already.
async function read(url: string, from: number, to: number, whole: boolean, onBytes: (n: number) => void) {
  const stop = new AbortController();
  let timer = setTimeout(() => stop.abort(), STALL);
  try {
    const r = await fetch(url, { cache: 'no-store', headers: whole ? {} : { Range: `bytes=${from}-${to - 1}` }, signal: stop.signal });
    if (!r.ok || !r.body) throw new Error(`${url}: ${r.status}`);
    // 200 instead of 206: the server ignored the range and sends the whole file, so skip to our part of it
    let skip = r.status === 206 ? 0 : from;
    const out = new Uint8Array(to - from);
    let n = 0;
    const reader = r.body.getReader();
    while (n < out.length) {
      const { done, value } = await reader.read();
      if (done) throw new Error(`${url}: ended early`);
      clearTimeout(timer);
      timer = setTimeout(() => stop.abort(), STALL);
      const part = value.subarray(Math.min(skip, value.length), skip + out.length - n);
      skip = Math.max(0, skip - value.length);
      out.set(part, n);
      n += part.length;
      onBytes(n);
    }
    reader.cancel().catch(() => {});
    return out;
  } finally {
    clearTimeout(timer);
  }
}

async function sha256(b: Uint8Array<ArrayBuffer>) {
  return [...new Uint8Array(await crypto.subtle.digest('SHA-256', b))].map((x) => x.toString(16).padStart(2, '0')).join('');
}

async function assemble(name: FileName, onProgress: (bytes: number) => void): Promise<Uint8Array<ArrayBuffer>> {
  const f = FILES[name];
  const cache = await openCache();
  for (const retry of [false, true]) {
    const file = new Uint8Array(f.size), whole = f.size <= PIECE;
    for (let from = 0, i = 0; from < f.size; from += PIECE, i++) {
      const to = Math.min(from + PIECE, f.size);
      const progress = (n: number) => onProgress(from + n);
      const hit = retry ? undefined : await cache?.match(key(name, i)).catch(() => undefined);
      let piece = hit && new Uint8Array(await hit.arrayBuffer());
      if (piece?.length !== to - from) {
        piece = undefined;
        if (f.hf && !hfDown && !retry) piece = await read(HF + name, from, to, whole, progress).catch(() => { hfDown = true; return undefined; });
        piece ??= await read(local(name), from, to, whole, progress);
        await put(cache, key(name, i), piece);
      }
      file.set(piece!, from);
      progress(to - from);
    }
    if ((await sha256(file)) === f.sha) {
      await put(cache, key(name, 'done'), 'ok');
      return file;
    }
  }
  await cache?.delete(key(name, 'done')).catch(() => {});
  throw new Error(`${name}: wrong checksum`);
}

// One download per file at a time: callers on this page share it, and other tabs wait and then read the cache.
const running = new Map<FileName, { done: Promise<Uint8Array<ArrayBuffer>>; listeners: Set<(bytes: number) => void> }>();
export function getFile(name: FileName, onProgress: (bytes: number) => void = () => {}) {
  let job = running.get(name);
  if (!job) {
    const listeners = new Set<(bytes: number) => void>();
    const work = () => assemble(name, (b) => listeners.forEach((l) => l(b)));
    const done = (navigator.locks ? navigator.locks.request(`asr-${name}`, work) : work()) as Promise<Uint8Array<ArrayBuffer>>;
    job = { done, listeners };
    running.set(name, job);
    const clear = () => running.delete(name);
    done.then(clear, clear);
  }
  job.listeners.add(onProgress);
  return job.done;
}

export async function isCached(name: FileName) {
  const cache = await openCache();
  return !!(await cache?.match(key(name, 'done')).catch(() => undefined));
}

// Files from an older version of the site
export async function dropOld() {
  const cache = await openCache();
  for (const r of (await cache?.keys()) ?? []) {
    if (!Object.values(FILES).some((f) => r.url.includes(f.sha))) await cache!.delete(r);
  }
}
