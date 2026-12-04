// news-image-20261203 — one picture summing up Thursday 3 December 2026's world news.
// Node 22, standard library only: copies entry.png beside this file into /output.
// The picture cap is 1 MiB and 1024x1024; the gate checks the bytes it copies.
// Revised after the first run to log the copied size on success as well.
import { copyFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const src = new URL('./entry.png', import.meta.url);
copyFileSync(src, join(out, 'entry.png'));

const bytes = statSync(src).size;
if (bytes > 1048576) console.error(`entry.png is ${bytes} bytes, over the 1 MiB cap`);
else console.log(`entry.png copied (${bytes} bytes)`);
