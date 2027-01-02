// Runs TinyASR (WebAssembly) off the main thread. Adapted from the demo page of
// https://github.com/dkaraush/tinyasr (web/index.html, Apache-2.0). One thread: more would need
// cross-origin isolation headers, which GitHub Pages can't send.
type In =
  | { type: 'engine'; wasm: Uint8Array<ArrayBuffer>; vad: Uint8Array<ArrayBuffer> }
  | { type: 'model'; model: Uint8Array<ArrayBuffer> }
  | { type: 'start'; lang: string; id: number }
  | { type: 'audio'; pcm: Float32Array; at: number }
  | { type: 'stop' | 'cancel' };

let x: any; // the engine's exports
let vad: Uint8Array;
let model = 0, session = 0, file = 0; // pointers
// Live mode shows words as they are spoken, but on one thread a slower device can't keep up with it.
// Once it falls this far behind, the recording so far is replayed in file mode: about 5 times cheaper,
// with the text arriving at pauses instead.
const MAX_LAG = 2500; // ms
let heard: Float32Array[] = []; // the recording so far, while in live mode
let words: unknown[] = []; // file mode's text
let lang = '';
let id = 0; // the dictation being heard, so the page can ignore late events of an earlier one

const mem = () => new Uint8Array(x.memory.buffer);
function put(b: Uint8Array): [number, number] { const p = x.tinyasr_alloc(b.length); mem().set(b, p); return [p, b.length]; }
const free = ([p, n]: [number, number]) => x.tinyasr_dealloc(p, n);
const text = (s: string) => put(new TextEncoder().encode(s + '\0'));
function str(p: number) {
  const m = mem();
  return p ? new TextDecoder().decode(m.slice(p, m.indexOf(0, p))) : '';
}
async function gunzip(b: Uint8Array<ArrayBuffer>) {
  return new Uint8Array(await new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer());
}
// Calls that return a pointer, or 0 with the reason in an error buffer
function make(call: (err: number, len: number) => number) {
  const err = put(new Uint8Array(512));
  const p = call(err[0], err[1]), why = str(err[0]);
  free(err);
  if (!p) throw new Error(why || 'TinyASR failed');
  return p;
}
function endSession() {
  if (session) x.tinyasr_session_free(session);
  if (file) x.tinyasr_file_free(file);
  session = file = 0;
  heard = [];
  words = [];
}
function begin(create: (lang: number, err: number, len: number) => number) {
  const l = text(lang);
  try { return make((err, n) => create(l[0], err, n)); } finally { free(l); }
}
function push(pcm: Float32Array, call: (p: number, n: number) => void) {
  const b = put(new Uint8Array(pcm.buffer, pcm.byteOffset, pcm.byteLength));
  try { call(b[0], pcm.length); } finally { free(b); }
}
function pushFile(pcm: Float32Array) { push(pcm, (p, n) => x.tinyasr_file_push(file, p, n)); readFile(); }
function readFile() {
  const before = words.length;
  for (let p; (p = x.tinyasr_file_next(file)); ) words.push(...JSON.parse(str(p)));
  if (words.length > before) postMessage({ type: 'events', id, events: [{ type: 'replace', words }] });
}
const events = (p: number) => postMessage({ type: 'events', id, events: JSON.parse(str(p) || '[]') });

async function handle(m: In) {
  if (m.type === 'engine') {
    vad = await gunzip(m.vad);
    x = (await WebAssembly.instantiate(m.wasm, { env: { now: () => performance.now() / 1000 } })).instance.exports;
  } else if (m.type === 'model') {
    endSession();
    if (model) x.tinyasr_free(model); // one language in memory at a time
    model = 0;
    const a = put(await gunzip(m.model)), v = put(vad);
    try { model = make((err, n) => x.tinyasr_load(a[0], a[1], v[0], v[1], err, n)); } finally { free(a); free(v); }
  } else if (m.type === 'start') {
    endSession();
    id = m.id;
    lang = m.lang;
    session = begin((l, err, n) => x.tinyasr_session_new(model, l, x.tinyasr_clock(), 0, 0, err, n));
  } else if (m.type === 'audio') {
    if (session && Date.now() - m.at > MAX_LAG) {
      const replay = heard;
      endSession();
      file = begin((l, err, n) => x.tinyasr_file_new(model, l, 1, err, n));
      replay.forEach(pushFile);
    }
    if (file) pushFile(m.pcm);
    else if (session) {
      heard.push(m.pcm);
      push(m.pcm, (p, n) => events(x.tinyasr_session_push(session, p, n)));
    }
  } else if (m.type === 'stop') {
    if (session) events(x.tinyasr_session_finish(session));
    if (file) { x.tinyasr_file_finish(file); readFile(); }
    endSession();
    postMessage({ type: 'stopped', id });
  } else endSession();
}

// Strictly in order: audio that arrives while the model loads waits its turn.
let queue = Promise.resolve();
onmessage = (e: MessageEvent<In>) => {
  queue = queue.then(() => handle(e.data)).catch((err) => postMessage({ type: 'error', text: String(err) }));
};
