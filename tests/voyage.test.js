import test from 'node:test';
import assert from 'node:assert/strict';
import config from '../data/worlds.json' with { type: 'json' };
import { heroPose, openingPose, makePath, samplePath, closestDistanceToWorld, flightPhase, warpEnvelope } from '../src/scene/voyage.js';
import { publicAssetPath } from '../src/scene/plates.js';

test('opening to AI path has finite endpoints and clear camera clearance', () => {
  const ai = config.worlds[0];
  const from = openingPose(config), to = heroPose(ai, config);
  const path = makePath(from, to, config.worlds);
  assert.deepEqual(samplePath(path, 0).position, from.position);
  assert.deepEqual(samplePath(path, 1).position, to.position);
  for (let i = 0; i <= 100; i++) {
    const pose = samplePath(path, i / 100);
    assert.ok([...pose.position, ...pose.target].every(Number.isFinite));
  }
  assert.ok(closestDistanceToWorld(path, ai) > ai.radius + .4);
});

test('public plate paths respect the configured base', () => {
  assert.equal(publicAssetPath('assets/cinematic/ai.webp', '/2026-a-year-in-orbit/'), '/2026-a-year-in-orbit/assets/cinematic/ai.webp');
});

test('cinematic phases and warp envelope preserve a quiet departure and approach', () => {
  assert.deepEqual([0, 1, 2.5, 4.5, 6].map(flightPhase), ['departure', 'acceleration', 'warp', 'deceleration', 'approach']);
  assert.equal(warpEnvelope(0), 0);
  assert.equal(warpEnvelope(2.5), 1);
  assert.equal(warpEnvelope(4.5), 1);
  assert.equal(warpEnvelope(6), 0);
});
