import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const webRoot = path.resolve(__dirname, '..');
const repoRoot = path.resolve(webRoot, '..');

function copyDir(src, dst) {
  if (!fs.existsSync(src)) {
    throw new Error(`Missing required source directory: ${src}`);
  }
  fs.mkdirSync(dst, { recursive: true });
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const s = path.join(src, entry.name);
    const d = path.join(dst, entry.name);
    if (entry.isDirectory()) {
      copyDir(s, d);
    } else {
      fs.copyFileSync(s, d);
    }
  }
}

// 1. Copy self-hosted Draco & Basis decoders from Three.js
const threeLibs = path.join(webRoot, 'node_modules', 'three', 'examples', 'jsm', 'libs');
copyDir(path.join(threeLibs, 'draco'), path.join(webRoot, 'public', 'decoders', 'draco'));
copyDir(path.join(threeLibs, 'basis'), path.join(webRoot, 'public', 'decoders', 'basis'));

// 2. Read active asset version from SSOT project-config.json
const cfg = JSON.parse(fs.readFileSync(path.join(repoRoot, 'contracts', 'project-config.json'), 'utf-8'));
const ver = cfg.activeAssetVersion;
if (ver && ver !== '0.0.0-unreleased') {
  const srcRel = path.join(repoRoot, 'artifacts', 'blender_exports', `v${ver}`);
  const dstRel = path.join(webRoot, 'public', 'assets', `v${ver}`);
  if (fs.existsSync(srcRel)) {
    copyDir(srcRel, dstRel);
    console.log(`[sync-assets] Synced release v${ver} -> public/assets/v${ver}`);
  } else {
    console.warn(`[sync-assets] Release folder missing: ${srcRel}`);
  }
}

// 3. Copy authoritative JSON contracts into public/contracts/
const dstContracts = path.join(webRoot, 'public', 'contracts');
fs.mkdirSync(dstContracts, { recursive: true });
for (const fn of [
  'project-config.json',
  'design-tokens.json',
  'object-mapping.json',
  'scene-configuration.json',
  'component-registry.json',
]) {
  fs.copyFileSync(path.join(repoRoot, 'contracts', fn), path.join(dstContracts, fn));
}

// 4. Refresh tokens.css from contracts/design-tokens.json
await import('./generate-tokens.mjs');
console.log('[sync-assets] Self-hosted decoders & contracts ready.');
