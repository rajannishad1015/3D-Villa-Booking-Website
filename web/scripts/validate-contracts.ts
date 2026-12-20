import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import Ajv2020 from 'ajv/dist/2020.js';
import addFormats from 'ajv-formats';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(__dirname, '../..');

const ajv = new Ajv2020({ allErrors: true, strict: false });
addFormats(ajv);

const pairs: ReadonlyArray<readonly [string, string]> = [
  ['contracts/project-config.json', 'contracts/schemas/project-config.schema.json'],
  ['contracts/design-tokens.json', 'contracts/schemas/design-tokens.schema.json'],
  ['contracts/object-mapping.json', 'contracts/schemas/object-mapping.schema.json'],
  ['contracts/scene-configuration.json', 'contracts/schemas/scene-configuration.schema.json'],
  ['contracts/component-registry.json', 'contracts/schemas/component-registry.schema.json'],
];

const cfg = JSON.parse(fs.readFileSync(path.join(repoRoot, 'contracts/project-config.json'), 'utf-8')) as {
  activeAssetVersion: string;
};

const allPairs: Array<readonly [string, string]> = [...pairs];
if (cfg.activeAssetVersion && cfg.activeAssetVersion !== '0.0.0-unreleased') {
  allPairs.push([
    `artifacts/blender_exports/v${cfg.activeAssetVersion}/asset-manifest.json`,
    'contracts/schemas/asset-manifest.schema.json',
  ]);
}

let failed = false;
for (const [dataRel, schemaRel] of allPairs) {
  const data = JSON.parse(fs.readFileSync(path.join(repoRoot, dataRel), 'utf-8')) as unknown;
  const schema = JSON.parse(fs.readFileSync(path.join(repoRoot, schemaRel), 'utf-8')) as Record<string, unknown>;
  const validate = ajv.compile(schema);
  const ok = validate(data);
  if (!ok) {
    failed = true;
    console.error(`[FAIL] ${dataRel}`, validate.errors);
  } else {
    console.log(`[PASS] ${dataRel}`);
  }
}

if (failed) {
  process.exit(1);
}
console.log(`[validate-contracts] All ${allPairs.length} contract files passed JSON Schema 2020-12 validation.`);
