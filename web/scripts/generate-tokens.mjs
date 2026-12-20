import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(__dirname, '../..');
const tokensPath = path.join(repoRoot, 'contracts', 'design-tokens.json');
const outPath = path.join(__dirname, '../src/styles/tokens.css');

const tokens = JSON.parse(fs.readFileSync(tokensPath, 'utf-8'));

const lines = [
  '/* AUTO-GENERATED FROM contracts/design-tokens.json — DO NOT EDIT MANUALLY */',
  '@import "tailwindcss";',
  '',
  ':root {',
];

function flatten(obj, prefix) {
  for (const [k, v] of Object.entries(obj)) {
    const kebab = k.replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase();
    const key = prefix ? `${prefix}-${kebab}` : kebab;
    if (v && typeof v === 'object' && !Array.isArray(v)) {
      flatten(v, key);
    } else if (typeof v === 'string' || typeof v === 'number') {
      lines.push(`  --${key}: ${v};`);
    }
  }
}

flatten(tokens.colors, 'color');
flatten(tokens.typography.fontFamilies, 'font');
flatten(tokens.spacing, 'space');
flatten(tokens.radii, 'radius');
flatten(tokens.zIndex, 'z');
flatten(tokens.motion.durationsMs, 'dur-ms');
flatten(tokens.motion.easings, 'ease');

for (const [name, spec] of Object.entries(tokens.typography.scale)) {
  const kebab = name.replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase();
  lines.push(`  --type-${kebab}-desktop: ${spec.desktop};`);
  lines.push(`  --type-${kebab}-mobile: ${spec.mobile};`);
  lines.push(`  --type-${kebab}-lh: ${spec.lineHeight};`);
  lines.push(`  --type-${kebab}-ls: ${spec.letterSpacing};`);
  lines.push(`  --type-${kebab}-weight: ${spec.weight};`);
}

lines.push('}', '');
lines.push(
  '*, *::before, *::after { box-sizing: border-box; }',
  'html, body, #root { margin: 0; padding: 0; width: 100%; height: 100%; overflow: hidden; background: var(--color-surfaces-canvas-backdrop); color: var(--color-text-primary); font-family: var(--font-sans); -webkit-font-smoothing: antialiased; }',
  '.font-display { font-family: var(--font-display); }',
  '.font-mono { font-family: var(--font-mono); }',
  '.hud-glass { background: var(--color-surfaces-hud-glass-primary); backdrop-filter: blur(16px); -webkit-backdrop-filter: blur(16px); border: 1px solid var(--color-surfaces-hud-border-subtle); }',
  '.hud-glass-elevated { background: var(--color-surfaces-hud-glass-elevated); backdrop-filter: blur(20px); -webkit-backdrop-filter: blur(20px); border: 1px solid var(--color-surfaces-hud-border-subtle); }',
  ':focus-visible { outline: 2px solid var(--color-text-accent-gold); outline-offset: 2px; }',
  '@media (prefers-reduced-motion: reduce) { *, *::before, *::after { animation-duration: 0.01ms !important; animation-iteration-count: 1 !important; transition-duration: 0.01ms !important; } }',
  '',
);

fs.mkdirSync(path.dirname(outPath), { recursive: true });
fs.writeFileSync(outPath, lines.join('\n'), 'utf-8');
console.log(`[generate-tokens] Wrote ${outPath}`);
