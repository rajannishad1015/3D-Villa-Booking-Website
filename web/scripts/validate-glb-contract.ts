import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

interface GlbJsonChunk {
  nodes?: Array<{ name?: string }>;
  cameras?: Array<{ name?: string }>;
  animations?: Array<{ name?: string }>;
  materials?: Array<{ name?: string; alphaMode?: string }>;
}

interface ManifestFile {
  role: string;
  path: string;
  sha256: string;
  sizeBytes: number;
}

interface AssetManifest {
  assetVersion: string;
  files: ManifestFile[];
}

interface ObjectMapping {
  zones: Array<{ cameraNode: string; targetNode: string }>;
  hotspots: Array<{
    hotspotId: string;
    blenderEmpty: string;
    raycastProxy: string;
    focusCamera: string;
    focusTarget: string;
    subcomponentNodes?: string[];
  }>;
  animations: Array<{ clipName: string }>;
}

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(__dirname, '../..');

const cfg = JSON.parse(fs.readFileSync(path.join(repoRoot, 'contracts/project-config.json'), 'utf-8')) as {
  activeAssetVersion: string;
};
const version = cfg.activeAssetVersion;
if (!version || version === '0.0.0-unreleased') {
  console.error('BLOCKED: activeAssetVersion is not activated yet.');
  process.exit(1);
}

const manifestPath = path.join(repoRoot, `artifacts/blender_exports/v${version}/asset-manifest.json`);
const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf-8')) as AssetManifest;
const mapping = JSON.parse(fs.readFileSync(path.join(repoRoot, 'contracts/object-mapping.json'), 'utf-8')) as ObjectMapping;

const allNodes = new Set<string>();
const allCameras = new Set<string>();
const allAnimations = new Set<string>();
const allMaterials = new Map<string, string>();
const hashChecks: Array<{ path: string; ok: boolean; expected: string; actual: string }> = [];

function readGlbJson(filePath: string): GlbJsonChunk {
  const buf = fs.readFileSync(filePath);
  const magic = buf.toString('ascii', 0, 4);
  if (magic !== 'glTF') {
    throw new Error(`Invalid GLB magic header in ${filePath}: ${magic}`);
  }
  const chunkLen = buf.readUInt32LE(12);
  const chunkType = buf.toString('ascii', 16, 20);
  if (chunkType !== 'JSON') {
    throw new Error(`Expected JSON chunk in ${filePath}, got ${chunkType}`);
  }
  return JSON.parse(buf.toString('utf-8', 20, 20 + chunkLen)) as GlbJsonChunk;
}

for (const f of manifest.files) {
  const abs = path.join(repoRoot, f.path);
  const raw = fs.readFileSync(abs);
  const actualSha = crypto.createHash('sha256').update(raw).digest('hex');
  hashChecks.push({ path: f.path, ok: actualSha === f.sha256, expected: f.sha256, actual: actualSha });
  if (f.path.endsWith('.glb')) {
    const glb = readGlbJson(abs);
    for (const n of glb.nodes ?? []) if (n.name) allNodes.add(n.name);
    for (const c of glb.cameras ?? []) if (c.name) allCameras.add(c.name);
    for (const a of glb.animations ?? []) if (a.name) allAnimations.add(a.name);
    for (const m of glb.materials ?? []) if (m.name) allMaterials.set(m.name, m.alphaMode ?? 'OPAQUE');
  }
}

const reqCameras = new Set<string>();
const reqTargets = new Set<string>();
const reqHotspots = new Set<string>();
const reqProxies = new Set<string>();
const reqSofa = new Set<string>();
const reqAnims = new Set<string>();

for (const z of mapping.zones) {
  reqCameras.add(z.cameraNode);
  reqTargets.add(z.targetNode);
}
for (const h of mapping.hotspots) {
  reqCameras.add(h.focusCamera);
  reqTargets.add(h.focusTarget);
  reqHotspots.add(h.blenderEmpty);
  reqProxies.add(h.raycastProxy);
  for (const s of h.subcomponentNodes ?? []) reqSofa.add(s);
}
for (const a of mapping.animations) reqAnims.add(a.clipName);

const missing = {
  cameras: [...reqCameras].filter((x) => !allCameras.has(x) && !allNodes.has(x)),
  targets: [...reqTargets].filter((x) => !allNodes.has(x)),
  hotspots: [...reqHotspots].filter((x) => !allNodes.has(x)),
  proxies: [...reqProxies].filter((x) => !allNodes.has(x)),
  sofaSubcomponents: [...reqSofa].filter((x) => !allNodes.has(x)),
  animations: [...reqAnims].filter((x) => !allAnimations.has(x)),
  hashMismatches: hashChecks.filter((h) => !h.ok).map((h) => h.path),
};

const palmAlphaMode = allMaterials.get('MAT_Foliage_TropicalPalm') ?? 'MISSING';
const passed =
  missing.cameras.length === 0 &&
  missing.targets.length === 0 &&
  missing.hotspots.length === 0 &&
  missing.proxies.length === 0 &&
  missing.sofaSubcomponents.length === 0 &&
  missing.animations.length === 0 &&
  missing.hashMismatches.length === 0 &&
  palmAlphaMode === 'MASK';

const report = {
  assetVersion: version,
  inspectedAt: new Date().toISOString(),
  passed,
  totalGlbNodes: allNodes.size,
  totalGlbCameras: allCameras.size,
  totalGlbAnimations: allAnimations.size,
  totalGlbMaterials: allMaterials.size,
  palmAlphaMode,
  verifiedCounts: {
    cameras: reqCameras.size - missing.cameras.length,
    targets: reqTargets.size - missing.targets.length,
    hotspots: reqHotspots.size - missing.hotspots.length,
    proxies: reqProxies.size - missing.proxies.length,
    sofaSubcomponents: reqSofa.size - missing.sofaSubcomponents.length,
    animations: reqAnims.size - missing.animations.length,
    sha256VerifiedFiles: hashChecks.filter((h) => h.ok).length,
  },
  missing,
  materials: Object.fromEntries(allMaterials.entries()),
};

const outDir = path.join(repoRoot, `artifacts/qa_reports/rc-v${version}`);
fs.mkdirSync(outDir, { recursive: true });
const outPath = path.join(outDir, 'glb_inspection_diff.json');
fs.writeFileSync(outPath, JSON.stringify(report, null, 2), 'utf-8');
console.log(JSON.stringify(report, null, 2));

if (!passed) {
  process.exit(1);
}
