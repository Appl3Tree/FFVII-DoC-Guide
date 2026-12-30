import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import * as esbuild from 'esbuild';

const root = process.cwd();
const checkDist = process.argv.includes('--dist');

function fail(msg) {
  console.error(`[audit:data] FAIL — ${msg}`);
  process.exit(1);
}

const srcDir = path.join(root, 'src');
function walk(dir) {
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walk(full));
    else if (/\.(ts|tsx)$/.test(entry.name)) out.push(full);
  }
  return out;
}

for (const file of walk(srcDir)) {
  const content = fs.readFileSync(file, 'utf8');
  if (content.includes('dangerouslySetInnerHTML')) fail(`dangerouslySetInnerHTML in ${file}`);
  if (/style=\{\{/.test(content)) fail(`inline style={{}} in ${file}`);
  if (/var\(--[^)]+\)\]\/\d+/.test(content)) fail(`dropped Tailwind var(--...)/opacity in ${file}`);
}

for (const coreFile of ['src/data/trackables.ts', 'src/data/searchIndex.ts']) {
  const content = fs.readFileSync(path.join(root, coreFile), 'utf8');
  const staticImportRe =
    /^import\s+(?!type\b).*from\s+['"]\.\/(weaponsData|extraMissionsData|achievementsData|encyclopediaData)['"]/m;
  if (staticImportRe.test(content)) fail(`Static import of lazy data in ${coreFile}`);
}

const tempDir = fs.mkdtempSync(path.join(os.tmpdir(), 'ff7doc-audit-data-'));
const outfile = path.join(tempDir, 'bundle.mjs');

try {
  await esbuild.build({
    stdin: {
      contents: `
        export * from './src/data/walkthroughData.ts';
        export * from './src/data/collectiblesData.ts';
        export * from './src/data/weaponsData.ts';
        export * from './src/data/extraMissionsData.ts';
        export * from './src/data/achievementsData.ts';
        export * from './src/data/encyclopediaData.ts';
        export * from './src/data/trackables.ts';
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

  const mod = await import(pathToFileURL(outfile).href);
  const errors = [];
  const idSet = new Set();
  const safeIdRe = /^[a-z0-9][a-z0-9_-]{0,63}$/;

  for (const item of mod.TRACKABLE_ITEMS) {
    if (!item.id || !item.label) errors.push('Empty trackable');
    if (!safeIdRe.test(item.id)) errors.push(`ID violates Firestore regex: ${item.id}`);
    if (idSet.has(item.id)) errors.push(`Duplicate ID: ${item.id}`);
    idSet.add(item.id);
  }

  const capSum = mod.WALKTHROUGH_STOPS.reduce((s, st) => s + st.capsuleCount, 0);
  if (capSum !== 82) errors.push(`Expected 82 Memory Capsules across stops, got ${capSum}`);
  if (mod.G_REPORTS.length !== 3) errors.push(`Expected 3 G-Reports, got ${mod.G_REPORTS.length}`);
  if (mod.OMEGA_REPORTS.length !== 8) errors.push(`Expected 8 Omega Reports, got ${mod.OMEGA_REPORTS.length}`);
  if (mod.S_RANK_METRICS.length !== 10) errors.push(`Expected 10 S-Rank metrics, got ${mod.S_RANK_METRICS.length}`);
  if (mod.EXTRA_MISSIONS.length !== 46) errors.push(`Expected 46 Extra Missions, got ${mod.EXTRA_MISSIONS.length}`);

  const bestiaryNames = new Set(mod.BESTIARY_ENTRIES.map((b) => b.name));
  const renderedIds = new Set();
  for (const stop of mod.WALKTHROUGH_STOPS) {
    renderedIds.add(stop.id);
    if (!idSet.has(stop.id)) errors.push(`Stop missing from TRACKABLE_ITEMS: ${stop.id}`);
    for (const p of stop.pickups) {
      renderedIds.add(p.id);
      if (!idSet.has(p.id)) errors.push(`Pickup missing from TRACKABLE_ITEMS: ${p.id}`);
    }
    for (const enemy of stop.inlineEnemies) {
      if (!bestiaryNames.has(enemy)) errors.push(`Inline enemy not in BESTIARY_ENTRIES: ${enemy} (${stop.id})`);
    }
  }
  for (const arr of [mod.G_REPORTS, mod.OMEGA_REPORTS, mod.EXTRA_MISSIONS, mod.UNLOCKABLE_MILESTONES]) {
    for (const row of arr) {
      renderedIds.add(row.id);
      if (!idSet.has(row.id)) errors.push(`Dataset ID missing from TRACKABLE_ITEMS: ${row.id}`);
    }
  }
  for (const item of mod.TRACKABLE_ITEMS) {
    if (!renderedIds.has(item.id)) errors.push(`Orphaned trackable ID: ${item.id}`);
  }

  if (errors.length > 0) fail(errors.join('\n'));

  if (checkDist) {
    const distAssets = path.join(root, 'dist', 'assets');
    if (!fs.existsSync(distAssets)) fail('dist/assets missing');
    const files = fs.readdirSync(distAssets);
    const indexHtml = fs.readFileSync(path.join(root, 'dist', 'index.html'), 'utf8');
    for (const chunkPrefix of [
      'weapons-data',
      'extra-missions-data',
      'achievements-data',
      'encyclopedia-reference',
      'firebase',
    ]) {
      if (!files.some((f) => f.startsWith(chunkPrefix) && f.endsWith('.js'))) {
        fail(`Expected lazy chunk "${chunkPrefix}-*.js" missing`);
      }
      if (indexHtml.includes(`assets/${chunkPrefix}-`)) {
        fail(`Lazy chunk "${chunkPrefix}" leaked into dist/index.html!`);
      }
    }
    if (
      indexHtml.includes('__CSP__') ||
      indexHtml.includes("'unsafe-inline'") ||
      indexHtml.includes('*.firebaseapp.com') ||
      !indexHtml.includes("style-src 'self'") ||
      !indexHtml.includes("font-src 'self'")
    ) {
      fail('dist/index.html failed strict production CSP audit');
    }
  }

  console.log(
    `[audit:data] PASS — ${mod.ALL_TRACKABLE_IDS.length} UI-verified trackables, ${mod.WALKTHROUGH_STOPS.length} stops (Ch.1–12, 82 Capsules), 3 G-Reports, 8 Omega Reports, 10 S-Rank metrics, ${mod.WEAPON_FRAMES.length} Frames, ${mod.GUN_PARTS.length} Parts, 46 Extra Missions, ${mod.BESTIARY_ENTRIES.length} Bestiary, ${mod.JUKEBOX_SECTIONS.length} Jukebox sections, ${mod.UNLOCKABLE_MILESTONES.length} Milestones, 0 inline styles, 0 dropped Tailwind tints.`,
  );
} finally {
  fs.rmSync(tempDir, { recursive: true, force: true });
}
