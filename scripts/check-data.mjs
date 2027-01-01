import { readFile, stat } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { resolve } from 'node:path';

const root = resolve(import.meta.dirname, '..');
const read = async path => JSON.parse(await readFile(resolve(root, path), 'utf8'));
const fail = message => { throw new Error(message); };
const vector = value => Array.isArray(value) && value.length === 3 && value.every(Number.isFinite);
const focus = value => Array.isArray(value) && value.length === 2 && value.every(n => Number.isFinite(n) && n >= 0 && n <= 1);
function webpDimensions(bytes) {
  if (bytes.toString('ascii', 0, 4) !== 'RIFF' || bytes.toString('ascii', 8, 12) !== 'WEBP') fail('Invalid WebP container');
  const chunk = bytes.toString('ascii', 12, 16);
  if (chunk === 'VP8 ') return [bytes.readUInt16LE(26) & 0x3fff, bytes.readUInt16LE(28) & 0x3fff];
  if (chunk === 'VP8L') return [1 + (bytes[21] | ((bytes[22] & 0x3f) << 8)), 1 + ((bytes[22] >> 6) | (bytes[23] << 2) | ((bytes[24] & 0x0f) << 10))];
  fail(`Unsupported WebP chunk: ${chunk}`);
}
async function checkAsset(asset, itemId) {
  if (asset.status !== 'ready' || !asset.required || !asset.aiGenerated || !asset.licence || !asset.attribution || !asset.creator) fail(`Invalid asset manifest: ${itemId}`);
  const bytes = await readFile(resolve(root, 'public', asset.path));
  const info = await stat(resolve(root, 'public', asset.path));
  const hash = createHash('sha256').update(bytes).digest('hex');
  if (info.size !== asset.sizeBytes || hash !== asset.sha256) fail(`Asset bytes mismatch: ${itemId}`);
  const [width, height] = webpDimensions(bytes);
  if (asset.width !== width || asset.height !== height) fail(`Asset dimensions mismatch: ${itemId}`);
}

export async function checkData() {
  const [worlds, manifest, archive] = await Promise.all([read('data/worlds.json'), read('data/asset_manifest.json'), read('data/archive.json')]);
  if (worlds.schemaVersion !== 2 || worlds.reviewStatus !== 'approved') fail('World configuration approval or schema invalid');
  if (manifest.schemaVersion !== 2 || !manifest.releaseApproved) fail('Asset manifest approval or schema invalid');
  if (archive.schemaVersion !== 1 || !archive.releaseApproved) fail('Archive approval or schema invalid');
  if (worlds.worlds.length !== 8 || worlds.worlds.filter(w => w.kind === 'planet').length !== 7 || worlds.worlds.at(-1)?.id !== 'oort') fail('Destination count/order invalid');
  if (!vector(worlds.star.center) || !vector(worlds.arrival.position) || !vector(worlds.arrival.target) || !focus(worlds.arrival.plateFocus)) fail('Opening geometry invalid');
  const ids = new Set();
  for (const world of worlds.worlds) {
    if (ids.has(world.id)) fail(`Duplicate world ${world.id}`);
    ids.add(world.id);
    if (!vector(world.center) || !focus(world.plateFocus) || !world.label) fail(`Invalid world ${world.id}`);
    if (world.kind === 'planet' && (!(world.radius > 0) || !(world.heroDistanceRadii > 0))) fail(`Invalid planet ${world.id}`);
  }
  if (manifest.assets.length !== 9) fail('Expected nine approved plates');
  const expected = [{ id: 'opening-plate', worldId: null, path: worlds.arrival.platePath }, ...worlds.worlds.map(w => ({ id: w.plateAssetId, worldId: w.id, path: w.platePath }))];
  for (const item of expected) {
    const asset = manifest.assets.find(a => a.assetId === item.id && a.worldId === item.worldId);
    if (!asset || asset.path !== item.path || asset.kind !== 'cinematic-plate') fail(`Invalid plate manifest: ${item.id}`);
    if (item.id === 'opening-plate' && asset.assetApproval !== 'owner-approved-2026-12-31') fail('Revised opening approval missing');
    if (!/^assets\/cinematic\/[a-z-]+\.webp$/.test(asset.path)) fail(`Invalid asset path: ${item.id}`);
    await checkAsset(asset, item.id);
  }
  const expectedAuxiliary = [
    ['ai-approach', 'destination-approach-plate', 'assets/cinematic/ai-approach.webp'],
    ...worlds.worlds.slice(1).map(world => [`${world.id}-approach`, 'destination-approach-plate', `assets/cinematic/${world.id}-approach.webp`]),
    ['cockpit-overlay', 'shared-cockpit-overlay', 'assets/cinematic/cockpit-overlay.webp'],
    ['warp-tunnel', 'shared-warp-texture', 'assets/cinematic/warp-tunnel.webp']
  ];
  if (manifest.auxiliaryAssets?.length !== expectedAuxiliary.length) fail('Expected ten auxiliary visuals');
  for (const [id, kind, path] of expectedAuxiliary) {
    const asset = manifest.auxiliaryAssets.find(item => item.assetId === id);
    if (!asset || asset.kind !== kind || asset.path !== path) fail(`Invalid auxiliary manifest: ${id}`);
    if (!asset.assetApproval) fail(`Auxiliary approval missing: ${id}`);
    if (id === 'ai-approach' && (asset.worldId !== 'ai' || asset.assetApproval !== 'owner-authorised-wo-001-approach')) fail('AI approach approval invalid');
    if (id.endsWith('-approach') && id !== 'ai-approach' && (asset.worldId !== id.slice(0, -9) || asset.assetApproval !== 'owner-authorised-wo-002-approach' || !focus(asset.approachFocus))) fail(`Approach approval or focus invalid: ${id}`);
    if (!id.endsWith('-approach') && asset.assetApproval !== 'owner-approved-2026-12-31') fail(`Auxiliary approval invalid: ${id}`);
    if (id === 'cockpit-overlay' && asset.transparentWindowVerified !== true) fail('Cockpit transparency approval missing');
    await checkAsset(asset, id);
  }
  if (archive.records.length !== 29 || archive.records.some(r => !ids.has(r.worldId) || r.reviewStatus !== 'approved')) fail('Archive structure invalid');
  const records = new Set(archive.records.map(r => r.id));
  if (records.size !== 29) fail('Duplicate archive record ID');
  const oort = worlds.worlds.at(-1);
  if (oort.objects.length !== 5 || oort.objects.some(o => !records.has(o.recordId) || !(o.radius > 0) || !vector(o.offset))) fail('Oort object contract invalid');
  return { worlds: worlds.worlds.length, records: archive.records.length, plates: manifest.assets.length, auxiliary: manifest.auxiliaryAssets.length };
}

if (process.argv[1] && resolve(process.argv[1]) === resolve(import.meta.filename)) {
  checkData().then(result => console.log(`Data valid: ${result.worlds} destinations, ${result.records} records, ${result.plates} plates, ${result.auxiliary} auxiliary visuals`)).catch(error => { console.error(error.message); process.exitCode = 1; });
}
