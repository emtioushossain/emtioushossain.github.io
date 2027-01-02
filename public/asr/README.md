# TinyASR files

The site's own copy of the speech recognition files used by the chat's voice input. Visitors get the models from Hugging Face first and from here when that fails. The `.wasm` engine is always served from here.

TinyASR is licensed under Apache-2.0 (see `LICENSE`). The contents are unmodified. The `.woff2` files are not fonts: they are the original `.gz` files renamed. The site downloads them in ranges, which breaks for `.gz` (download managers take the request over) and for unknown types (GitHub Pages compresses them).

- Models: https://huggingface.co/TelegramMessenger/TinyASR at `cff162d1ec1a8cd3bd18ad1ac893c5718f9a4f98`, folder `models/`
- Engine: https://github.com/dkaraush/tinyasr at `8fe38ebb62eb4a3e20956a19eebe41331d333bcf`, folder `web/`

| File | SHA-256 |
|---|---|
| `en.tzf.woff2` (English) | `90099a89382206519d84202a902d818cac6779187932e2b1f4571c48ba314574` |
| `bn.tzf.woff2` (Bangla) | `acf676cdf33b97072f83224a5af7af105f1a4d86d7e448b6a4afc5d387cba791` |
| `silero_vad.onnx.woff2` (finds speech) | `4f4fd094f7d05a852d037c5c190c91fd2c0b87047f4f788da63ad7322e7fbc13` |
| `tinyasr-relaxed.wasm` | `e153915b0398af07b7c86c4335186bb874a1e2923022d00ced53fc6175411074` |
| `tinyasr.wasm` (browsers without relaxed SIMD) | `db364aff66b3dfee701b678f1e87f44bdf838897ad719aa4cbd183fc2509cbeb` |

To update: replace the files, then change the commit, sizes and hashes in `src/scripts/asr-files.ts` and here.
