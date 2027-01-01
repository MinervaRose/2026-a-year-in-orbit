import { readFile, readdir, stat } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { resolve } from 'node:path';
import { checkData } from './check-data.mjs';

const root = resolve(import.meta.dirname, '..');
const read = path => readFile(resolve(root, path));
const fail = message => { throw new Error(message); };
const sha256 = bytes => createHash('sha256').update(bytes).digest('hex');
// Freeze the exact owner-approved public data for this release.
const approvedData = [
  ['data/archive.json', 'ba47d9be65eb1e7eb0f849dd8eaaa8aeebe31c80518e9043f3c6ef1c952f622a'],
  ['data/worlds.json', 'bbb127d8a206415892a59c7c0998085cf6cb84e9581bf7b147fcd8f3171105f9'],
  ['data/asset_manifest.json', '92f809c7c24ed7fd72fba678a46b039ba94ccf6f4b2cf747e2bfb0ca1d67f9bb']
];
const knownFiles = [
  ['public/assets/audio/newer-wave.mp3', 'ef26589e066cc2f60f9523f8a3c17e543f57fc9e1145efc3bc46f7e5db92d0bc'],
  ['public/assets/fonts/space-grotesk/SpaceGrotesk-Regular.ttf', '637578d47b0e70e02b3eb5056847dd9add17bd683234d28f5d11a6cf66ff2725'],
  ['public/assets/fonts/space-grotesk/OFL.txt', 'c6dec685825f73b18c20926fddc65e8315642e12986f15db0699170940a09efc']
];

export async function checkRelease() {
  const counts = await checkData();
  for (const [path, hash] of approvedData) {
    const text = (await read(path)).toString('utf8').replace(/\r\n/g, '\n');

    if (sha256(text) !== hash) {
      fail(`Owner-approved release data changed: ${path}`);
    }
  }
  const [manifest, worlds, archive, vite, css, main, credits, policy, licence, readme] = await Promise.all([
    'data/asset_manifest.json', 'data/worlds.json', 'data/archive.json', 'vite.config.js',
    'src/styles.css', 'src/main.js', 'public/assets/audio/CREDITS.md',
    'docs/RIGHTS_POLICY.md', 'LICENSE.md', 'README.md'
  ].map(async path => read(path).then(bytes => path.endsWith('.json') ? JSON.parse(bytes) : bytes.toString('utf8'))));
  if (!vite.includes("base: '/2026-a-year-in-orbit/'")) fail('GitHub Pages base path invalid');
  const assets = [...manifest.assets, ...manifest.auxiliaryAssets];
  if (new Set(assets.map(a => a.assetId)).size !== 19 || new Set(assets.map(a => a.path)).size !== 19) fail('Duplicate or unexpected visual asset');
  const expectedVisuals = new Set(assets.map(a => a.path.replace('assets/cinematic/', '')));
  const actualVisuals = await readdir(resolve(root, 'public/assets/cinematic'));
  if (actualVisuals.length !== expectedVisuals.size || actualVisuals.some(name => !expectedVisuals.has(name))) fail('Unexpected or missing cinematic file');
  if (assets.some(a => a.status !== 'ready' || !a.required || !a.sha256 || !a.licence || !a.attribution || !a.creator)) fail('Visual rights or readiness missing');
  if (worlds.worlds.some(w => 'albedoPath' in w || 'bumpPath' in w || 'cloudPath' in w)) fail('Obsolete map path');
  if (archive.records.length !== 29 || archive.records.some(r => r.reviewStatus !== 'approved')) fail('Unapproved release record');
  for (const [path, hash] of knownFiles) {
    const bytes = await read(path);
    const content = path.endsWith('.txt')
      ? bytes.toString('utf8').replace(/\r\n/g, '\n')
      : bytes;

    if (sha256(content) !== hash || !(await stat(resolve(root, path))).isFile()) {
      fail(`Local asset integrity mismatch: ${path}`);
    }
  }
  const audio = await read('public/assets/audio/newer-wave.mp3');
  if (!(audio.subarray(0, 3).toString('ascii') === 'ID3' || (audio[0] === 0xff && (audio[1] & 0xe0) === 0xe0))) fail('Audio header invalid');
  const font = await read('public/assets/fonts/space-grotesk/SpaceGrotesk-Regular.ttf');
  if (font.readUInt32BE(0) !== 0x00010000 && font.toString('ascii', 0, 4) !== 'OTTO') fail('Font header invalid');
  if (!credits.includes('USUAN2000024') || !credits.includes('CC BY 4.0') || !policy.includes('Space Grotesk') || !licence.includes('MIT License') || !licence.includes('personal archival copy') || !readme.includes('Newer Wave')) fail('Licence or attribution notice missing');
  if (!main.includes("publicAssetPath('assets/audio/newer-wave.mp3')") || !css.includes('SpaceGrotesk-Regular.ttf')) fail('Local asset reference missing');
  return { ...counts, assets: assets.length, audioBytes: audio.length };
}

if (process.argv[1] && resolve(process.argv[1]) === resolve(import.meta.filename)) {
  checkRelease().then(result => console.log(`Release valid: ${result.worlds} destinations, ${result.records} records, ${result.assets} visuals, local font and audio`)).catch(error => { console.error(error.message); process.exitCode = 1; });
}
