// Speech to text for the chat, on the visitor's device: microphone → asr-worker → text. Nothing is uploaded.
import { dropOld, getFile, isCached, sizeOf, type FileName } from './asr-files';

export type Lang = 'en' | 'bn';
export type State =
  | { at: 'downloading'; percent: number }
  | { at: 'listening' | 'finishing' | 'done' }
  | { at: 'error'; why: 'blocked' | 'no-mic' | 'silent' | 'download' | 'failed' };
type Word = { text: string; join?: boolean };
type Event = { type: string; words: Word[]; open: Word[]; tail: Word[] };
type Mic = { stream: MediaStream; ctx: AudioContext };

const MAX = 120_000; // ms: stops by itself after two minutes
const CODE = { en: 'en-US', bn: 'bn' };
// A tiny module with one relaxed SIMD instruction: does this browser have it?
const RELAXED = new Uint8Array([0, 97, 115, 109, 1, 0, 0, 0, 1, 5, 1, 96, 0, 1, 123, 3, 2, 1, 0, 10, 15, 1, 13, 0, 65, 1, 253, 15, 65, 2, 253, 15, 253, 128, 2, 11]);
const ENGINE: FileName = WebAssembly.validate(RELAXED) ? 'tinyasr-relaxed.wasm' : 'tinyasr.wasm';
const VAD: FileName = 'silero_vad.onnx.gz';
const files = (lang: Lang): FileName[] => [ENGINE, VAD, `${lang}.tzf.gz`];

const missing = async (lang: Lang) => {
  const names = files(lang);
  const have = await Promise.all(names.map(isCached));
  return names.filter((_, i) => !have[i]);
};

async function download(names: FileName[], onPercent: (p: number) => void) {
  const total = names.reduce((a, n) => a + sizeOf(n), 0);
  const got = new Map<FileName, number>();
  await Promise.all(names.map((n) => getFile(n, (b) => {
    got.set(n, b);
    onPercent(Math.floor((100 * [...got.values()].reduce((a, v) => a + v, 0)) / total));
  })));
}

/** Downloads what the language needs, so the first tap on the mic is quick. Loads nothing into memory. */
export async function preload(lang: Lang) {
  dropOld().catch(() => {});
  await download(await missing(lang), () => {});
}

let worker: Worker | undefined;
let loaded: Lang | undefined;
let onWorker: (m: { type: string; id?: number; events?: Event[]; text?: string }) => void = () => {};
let count = 0;
function drop() { worker?.terminate(); worker = loaded = undefined; }

let starting: Promise<unknown> = Promise.resolve();
// One start at a time, or two quick taps would make two workers
function engine(lang: Lang) {
  const w = starting.then(() => boot(lang));
  starting = w.catch(() => {});
  return w;
}
async function boot(lang: Lang) {
  if (!worker) {
    const [wasm, vad] = await Promise.all([getFile(ENGINE), getFile(VAD)]);
    worker = new Worker(new URL('./asr-worker.ts', import.meta.url), { type: 'module' });
    worker.onmessage = (e) => onWorker(e.data);
    worker.onerror = () => onWorker({ type: 'error', text: 'worker' });
    worker.postMessage({ type: 'engine', wasm, vad });
  }
  if (loaded !== lang) {
    const model = await getFile(`${lang}.tzf.gz`);
    worker.postMessage({ type: 'model', model }, [model.buffer]);
    loaded = lang;
  }
  return worker;
}

// Resamples the microphone to 16 kHz mono in 40 ms pieces. From the TinyASR demo (Apache-2.0).
const WORKLET = `registerProcessor('pcm16k', class extends AudioWorkletProcessor {
  constructor() { super(); this.r = sampleRate / 16000; this.t = 0; this.p = 0; this.q = 0; this.o = []; }
  process(i) {
    const c = i[0][0]; if (!c) return true;
    const r = this.r, n = c.length, x = new Float32Array(n);
    for (let j = 0; j < n; j++) { const a = j > 0 ? c[j - 1] : this.p, b = c[j], d = j + 1 < n ? c[j + 1] : b; x[j] = r >= 2 ? (a + b + d) / 3 : b; }
    let t = this.t;
    while (t < n - 1) { const k = Math.floor(t), f = t - k, a = k < 0 ? this.q : x[k]; this.o.push(a + (x[k + 1] - a) * f); t += r; }
    this.t = t - n; this.p = c[n - 1]; this.q = x[n - 1];
    if (this.o.length >= 640) { const o = Float32Array.from(this.o); this.o = []; this.port.postMessage(o, [o.buffer]); }
    return true;
  }
});`;

// raw: without the browser's own processing, which is what the model was trained on
async function openMic(raw: boolean, onPcm: (pcm: Float32Array) => void): Promise<Mic> {
  const stream = await navigator.mediaDevices.getUserMedia({ audio: raw ? { echoCancellation: false, noiseSuppression: false, autoGainControl: false } : true });
  const ctx = new AudioContext();
  const url = URL.createObjectURL(new Blob([WORKLET], { type: 'text/javascript' }));
  try {
    await ctx.audioWorklet.addModule(url);
    const node = new AudioWorkletNode(ctx, 'pcm16k');
    node.port.onmessage = (e) => onPcm(e.data);
    ctx.createMediaStreamSource(stream).connect(node);
    if (ctx.state === 'suspended') await ctx.resume();
    return { stream, ctx };
  } catch (err) {
    closeMic({ stream, ctx });
    throw err;
  } finally {
    URL.revokeObjectURL(url);
  }
}
function closeMic(m?: Mic) {
  m?.stream.getTracks().forEach((t) => t.stop());
  m?.ctx.close().catch(() => {});
}

/**
 * Starts dictation. `onText` gets everything said so far each time it changes; `onState` ends with 'done' or 'error'.
 * `stop` finishes the last words; `cancel` drops everything at once, with no more callbacks.
 */
export function dictate(lang: Lang, onText: (text: string) => void, onState: (s: State) => void) {
  const id = ++count;
  let over = false, stopping = false;
  let mic: Mic | undefined;
  let timer = 0;
  let words: Word[] = [], open: Word[] = [];
  let send: (m: object, move?: Transferable[]) => void = () => {};

  const end = (s?: State) => {
    if (over) return;
    over = true;
    clearTimeout(timer);
    closeMic(mic);
    if (s) onState(s);
  };
  const fail = (err: unknown) => {
    const name = (err as Error)?.name;
    end({ at: 'error', why: name === 'NotAllowedError' ? 'blocked' : name === 'NotFoundError' ? 'no-mic' : 'failed' });
  };
  const stop = () => {
    if (over || stopping) return;
    if (!mic) return end({ at: 'done' }); // still downloading or asking for the microphone
    stopping = true;
    clearTimeout(timer);
    closeMic(mic);
    onState({ at: 'finishing' });
    send({ type: 'stop' });
  };

  async function run() {
    const need = await missing(lang);
    if (need.length) {
      onState({ at: 'downloading', percent: 0 });
      try {
        await download(need, (percent) => over || onState({ at: 'downloading', percent }));
      } catch {
        return end({ at: 'error', why: 'download' });
      }
    }
    if (over) return;

    let heard = 0, peak = 0, raw = true;
    const onPcm = (pcm: Float32Array) => {
      if (over || stopping) return;
      for (const v of pcm) peak = Math.max(peak, Math.abs(v));
      heard += pcm.length;
      if (raw && heard > 32_000 && peak < 0.001) { // some devices give silence without the browser's processing
        raw = false;
        closeMic(mic);
        openMic(false, onPcm).then((m) => { if (over || stopping) closeMic(m); else mic = m; }).catch(fail);
      }
      send({ type: 'audio', pcm, at: Date.now() }, [pcm.buffer]);
    };

    // The engine loads while the microphone opens. Messages keep their order, so early words wait for it.
    const ready = engine(lang);
    send = (m, move = []) => { ready.then((w) => { if (!over) w.postMessage(m, move); }, () => {}); };
    ready.catch(() => { if (!over) { drop(); end({ at: 'error', why: 'download' }); } });
    onWorker = (m) => {
      if (m.type === 'error') { drop(); return fail(m.text); }
      if (over || m.id !== id) return;
      if (m.type === 'stopped') {
        return end(words.length ? { at: 'done' } : { at: 'error', why: 'silent' });
      }
      for (const e of m.events!) {
        if (e.type === 'commit') { words.push(...e.words); open = []; }
        else if (e.type === 'replace') { words = e.words; open = []; }
        else if (e.type === 'partial') open = [...e.open, ...e.tail];
      }
      onText([...words, ...open].map((w, i) => (i && !w.join ? ' ' : '') + w.text).join(''));
    };
    send({ type: 'start', lang: CODE[lang], id });

    const m = await openMic(true, onPcm);
    if (over) return closeMic(m);
    mic = m;
    m.stream.getAudioTracks()[0].onended = stop; // unplugged
    timer = window.setTimeout(stop, MAX);
    onState({ at: 'listening' });
  }
  run().catch(fail);

  return {
    stop,
    cancel() {
      if (over) return;
      end();
      worker?.postMessage({ type: 'cancel' });
    },
  };
}
