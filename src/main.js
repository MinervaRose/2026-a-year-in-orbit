import './styles.css';
import config from '../data/worlds.json';
import { createScene } from './scene/renderer.js';
import { createPlates, publicAssetPath } from './scene/plates.js';
import { createApproachLayer } from './scene/approach.js';
import { heroPose, makePath, openingPose, samplePath, subtract, normalize, scale, lerp, smoothstep, flightPhase, warpEnvelope, warpVisibility } from './scene/voyage.js';
import { createUI } from './ui.js';
import { createNavigation } from './navigation.js';

const ui = createUI();
const app = document.querySelector('#app');
const sceneContainer = document.querySelector('#scene');
const plates = createPlates(document.querySelector('#plates'));
const approach = createApproachLayer(document.querySelector('#approach'));
const worlds = config.worlds;
const approachFocus = {
  ai: [.82, .5], 'earth-space': [.82, .51], research: [.75, .51],
  'writing-reason': [.76, .52], 'writing-reflection': [.82, .51],
  engineering: [.82, .51], education: [.82, .5], oort: [.74, .5]
};
const opening = openingPose(config);
const firstPath = makePath(opening, heroPose(worlds[0], config), worlds);
const navigation = createNavigation(firstPath, worlds[0]);
const cockpit = document.querySelector('#cockpit');
cockpit.src = publicAssetPath('assets/cinematic/cockpit-overlay.webp');
cockpit.fetchPriority = 'high';
const motionMedia = matchMedia('(prefers-reduced-motion: reduce)');
let reducedMotion = motionMedia.matches;
let state = 'opening';
let currentIndex = -1;
let targetIndex = -1;
let token = 0;
let frame = 0;
let scene = null;
let targetImage = null;
let approachImage = null;
let shownArrival = false;
let approachShown = false;
let flightAbort = new AbortController();

function wait(ms) { return new Promise(resolve => setTimeout(resolve, ms)); }
function updateControls() { ui.controls({ currentIndex, count: worlds.length, state }); }
function failure(error) {
  cancelAnimationFrame(frame);
  scene = null;
  if (state === 'travelling') void settle();
  ui.fallback('3D is unavailable. Plate navigation remains available.');
  console.warn('Transit renderer unavailable:', error.message);
}
async function settle() {
  if (state !== 'travelling') return;
  const mine = ++token;
  state = 'settled';
  currentIndex = targetIndex;
  const world = worlds[currentIndex];
  cancelAnimationFrame(frame);
  frame = 0;
  flightAbort.abort();
  let artworkFailed = false;
  try {
    targetImage ??= await Promise.race([
      plates.prepare(world.platePath),
      wait(3000).then(() => { throw new Error('Arrival image decode timed out'); })
    ]);
    if (mine !== token) return;
    plates.show(targetImage, world.plateFocus);
    plates.commit();
  } catch {
    if (mine !== token) return;
    artworkFailed = true;
    if (approachImage) {
      plates.show(approachImage, approachFocus[world.id]);
      plates.commit();
    }
  }
  // Clear the opaque transit layers only after the new plate is committed.
  // This also keeps Skip deterministic while the target image is decoding.
  approach.clear();
  scene?.clearMotion();
  delete sceneContainer.dataset.phase;
  navigation.settle();
  ui.settled(world);
  app.dataset.world = world.id;
  updateControls();
  if (artworkFailed) ui.fallback('Arrival artwork could not load. Navigation remains available.');
  scene?.resize();
}
async function travel(index) {
  if (state === 'travelling' || index < 0 || index >= worlds.length || index === currentIndex) return;
  const world = worlds[index];
  app.dataset.world = world.id;
  const from = currentIndex < 0 ? opening : heroPose(worlds[currentIndex], config);
  const path = makePath(from, heroPose(world, config), worlds);
  targetIndex = index;
  targetImage = null;
  approachImage = null;
  shownArrival = false;
  approachShown = false;
  state = 'travelling';
  const mine = ++token;
  approach.clear();
  navigation.setRoute(path, world);
  navigation.engage();
  ui.travelling(world.label);
  updateControls();
  scene?.resize();
  const loading = Promise.allSettled([
    plates.prepare(world.platePath).then(image => { if (mine === token) targetImage = image; }),
    approach.prepare(`assets/cinematic/${world.id}-approach.webp`).then(image => { if (mine === token) approachImage = image; })
  ]);
  if (reducedMotion || !scene) { void settle(); return; }
  scene.render(from);
  await wait(380);
  if (mine !== token) return;
  let elapsed = 0;
  let last = performance.now();
  let previousPose = from;
  const duration = 8620;
  function tick(now) {
    frame = 0;
    if (mine !== token || document.hidden) return;
    const realDelta = Math.max(0, now - last);
    last = now;
    elapsed += Math.min(50, realDelta);
    const progress = Math.min(1, elapsed / duration);
    const seconds = (elapsed + 380) / 1000;
    const phase = flightPhase(seconds);
    sceneContainer.dataset.phase = phase;
    const pose = samplePath(path, progress);
    const direction = normalize(subtract(pose.position, previousPose.position));
    const passage = Boolean(world.twinGroup || world.kind === 'outer-region');
    const transit = warpEnvelope(seconds);
    navigation.update(progress, transit, seconds >= 5.55 ? 'approach' : phase);
    const forward = normalize(subtract(pose.target, pose.position));
    const right = normalize([-forward[2], 0, forward[0]]);
    const framing = sceneContainer.clientWidth >= 700 ? 1.2 * smoothstep(progress) : 0;
    let cameraTarget = subtract(pose.target, scale(right, framing));
    if (world.kind === 'outer-region') cameraTarget = lerp(cameraTarget, world.center, smoothstep((seconds - 4.1) / .8));
    const framedPose = { position: pose.position, target: cameraTarget };
    const plateBlend = targetImage ? smoothstep((seconds - 8.05) / .85) : 0;
    scene.render(framedPose, Math.min(.05, realDelta / 1000), { direction, intensity: transit, warpVisibility: warpVisibility(seconds), phase, seconds, targetId: world.id, focus: smoothstep((seconds - 5.4) / .9), plateBlend, passage });
    if (seconds >= 5.55 && approachImage) {
      if (!approachShown) { approach.show(approachImage, approachFocus[world.id]); approachShown = true; }
      const push = world.id === 'oort' || world.twinGroup ? .72 : 1.15;
      approach.render((seconds - 5.65) / 2.65, (seconds - 5.55) / .6, push);
    }
    if (seconds >= 8.05 && targetImage) {
      if (!shownArrival) { app.classList.add('plate-reveal'); plates.show(targetImage, world.plateFocus, false, 0); shownArrival = true; }
      plates.setOpacity(plateBlend);
    }
    previousPose = pose;
    if (elapsed < duration) frame = requestAnimationFrame(tick);
    else void Promise.race([loading, wait(3000)]).then(() => { if (mine === token) void settle(); });
  }
  frame = requestAnimationFrame(tick);
  document.addEventListener('visibilitychange', () => {
    if (mine !== token || state !== 'travelling' || document.hidden || frame) return;
    last = performance.now();
    frame = requestAnimationFrame(tick);
  }, { signal: flightAbort.signal });
}
function start(index) {
  if (state === 'travelling') return;
  flightAbort.abort();
  flightAbort = new AbortController();
  void travel(index);
}
ui.begin.addEventListener('click', () => start(0));
ui.skip.addEventListener('click', () => void settle());
ui.previous.addEventListener('click', () => start(currentIndex - 1));
ui.next.addEventListener('click', () => start(currentIndex + 1));
ui.destination.addEventListener('change', event => start(worlds.findIndex(world => world.id === event.target.value)));
ui.replay.addEventListener('click', () => {
  if (state !== 'settled') return;
  ++token;
  currentIndex = -1;
  state = 'opening';
  delete app.dataset.world;
  approach.clear();
  ui.opening();
  updateControls();
  navigation.setRoute(firstPath, worlds[0]);
  navigation.programmed();
  plates.prepare(config.arrival.platePath).then(image => { if (state === 'opening') plates.show(image, config.arrival.plateFocus); }).catch(() => ui.fallback('Opening artwork could not load. Navigation remains available.'));
  scene?.render(opening);
});
motionMedia.addEventListener('change', event => { reducedMotion = event.matches; if (reducedMotion && state === 'travelling') void settle(); });
window.addEventListener('resize', () => scene?.resize());
for (const world of worlds) ui.destination.add(new Option(world.label, world.id));
updateControls();
plates.prepare(config.arrival.platePath).then(image => { if (state === 'opening') plates.show(image, config.arrival.plateFocus); }).catch(() => ui.fallback('Opening artwork could not load. You can still begin the voyage.'));
scene = createScene(sceneContainer, config, failure);
if (scene) scene.render(opening);
