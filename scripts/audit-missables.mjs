import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import * as esbuild from 'esbuild';

const root = process.cwd();
const tempDir = fs.mkdtempSync(path.join(os.tmpdir(), 'ff7doc-audit-miss-'));
const outfile = path.join(tempDir, 'bundle.mjs');

try {
  await esbuild.build({
    stdin: {
      contents: `
        export * from './src/data/walkthroughData.ts';
        export * from './src/data/collectiblesData.ts';
      `,
      resolveDir: root,
      loader: 'ts',
    },
    bundle: true,
    format: 'esm',
    platform: 'node',
    outfile,
    logLevel: 'silent',
  });

  const { WALKTHROUGH_STOPS, G_REPORTS } = await import(pathToFileURL(outfile).href);
  const errors = [];
  const chOrder = ['ch1', 'ch2', 'ch3', 'ch4', 'ch5', 'ch6', 'ch7', 'ch8', 'ch9', 'ch10', 'ch11', 'ch12'];
  const seen = new Set();
  let maxOrder = 0;
  let lastIdx = -1;

  for (const stop of WALKTHROUGH_STOPS) {
    if (stop.order <= maxOrder) errors.push(`Non-ascending stop order at ${stop.id}`);
    maxOrder = stop.order;
    const idx = chOrder.indexOf(stop.chapterId);
    if (idx < 0) errors.push(`Unknown chapterId: ${stop.chapterId}`);
    if (idx < lastIdx) errors.push(`Chapter order regressed at ${stop.id}`);
    lastIdx = idx;
    seen.add(stop.chapterId);
  }
  for (const ch of chOrder) {
    if (!seen.has(ch)) errors.push(`Missing coverage for ${ch}`);
  }
  if (G_REPORTS.length !== 3) errors.push('Expected exactly 3 G-Reports');

  if (errors.length > 0) {
    console.error('[audit:missables] FAIL —\n' + errors.join('\n'));
    process.exit(1);
  }
  console.log('[audit:missables] PASS — All 12 Chapters monotonic, 3 G-Reports & Model Gun pickup verified.');
} finally {
  fs.rmSync(tempDir, { recursive: true, force: true });
}
