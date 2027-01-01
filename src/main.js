import './styles.css';
import config from '../data/worlds.json';
import { createScene } from './scene/renderer.js';
import { createPlates, publicAssetPath } from './scene/plates.js';
import { createApproachLayer } from './scene/approach.js';
import { heroPose, makePath, openingPose, samplePath, subtract, normalize, scale, lerp, smoothstep, flightPhase, warpEnvelope, warpVisibility } from './scene/voyage.js';
import { createUI } from './ui.js';
import { createNavigation } from './navigation.js';
import { createArchive } from './archive.js';
import { createStarMap } from './star-map.js';
import { createSoundtrack } from './soundtrack.js';

const ui = createUI();
const music = document.querySelector('#voyage-music');
music.src = publicAssetPath('assets/audio/newer-wave.mp3');
const soundtrack = createSoundtrack(music, document.querySelectorAll('[data-music-toggle]'));
const archive = createArchive(document.querySelector('#record-select'), document.querySelector('#record-content'));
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
let motionOverride = null;
let textMode = false;
let mapMode = false;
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
const starMap = createStarMap(worlds, world => directArrival(worlds.indexOf(world)));
function setMapMode(enabled) {
  if (state === 'travelling') return;
  mapMode = enabled;
  ui.setMapMode(enabled);
  if (enabled) {
    starMap.update(worlds[currentIndex]?.id);
    requestAnimationFrame(starMap.drawRoutes);
    ui.mapReturn.focus();
  } else ui.mapToggle.focus();
}
function failure(error) {
  cancelAnimationFrame(frame);
  scene = null;
  if (state === 'travelling') void settle(true);
  setTextMode(true);
  ui.fallback('Cinematic rendering is unavailable. The reading view remains available.');
  console.warn('Transit renderer unavailable:', error.message);
}
function setTextMode(enabled) {
  textMode = enabled;
  ui.setTextMode(enabled);
  if (enabled) {
    cancelAnimationFrame(frame);
    frame = 0;
    scene?.clearMotion();
    // Changing presentation does not start the voyage from the landing page.
    if (state === 'travelling') void settle(true);
  }
}
async function settle(immediate = false) {
  if (state !== 'travelling') return;
  const mine = ++token;
  state = 'settled';
  currentIndex = targetIndex;
  const world = worlds[currentIndex];
  cancelAnimationFrame(frame);
  frame = 0;
  flightAbort.abort();
  let archivePresented = false;
  function presentArchive() {
    ui.settled(world);
    archive.show(world);
    app.dataset.world = world.id;
    updateControls();
    archivePresented = true;
  }
  if (textMode || immediate) presentArchive();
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
  plates.endDeparture();
  approach.clear();
  scene?.clearMotion();
  delete sceneContainer.dataset.phase;
  navigation.settle();
  if (!archivePresented) presentArchive();
  if (artworkFailed) {
    setTextMode(true);
    ui.fallback('Arrival artwork could not load. The reading view remains available.');
  }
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
  if (currentIndex >= 0 && !reducedMotion && !textMode && scene) {
    plates.endDeparture();
    plates.beginDeparture();
  }
  ui.travelling(world.label);
  updateControls();
  scene?.resize();
  const loading = Promise.allSettled([
    plates.prepare(world.platePath).then(image => { if (mine === token) targetImage = image; }),
    approach.prepare(`assets/cinematic/${world.id}-approach.webp`).then(image => { if (mine === token) approachImage = image; })
  ]);
  if (reducedMotion || textMode || !scene) { void settle(true); return; }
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
  if (state === 'travelling' || index < 0 || index >= worlds.length || index === currentIndex) return;
  soundtrack.engage();
  flightAbort.abort();
  flightAbort = new AbortController();
  void travel(index);
}
function directArrival(index) {
  if (index < 0 || index >= worlds.length || state === 'travelling') return;
  setMapMode(false);
  soundtrack.engage();
  if (index === currentIndex) return;
  flightAbort.abort();
  flightAbort = new AbortController();
  targetIndex = index;
  targetImage = null;
  approachImage = null;
  state = 'travelling';
  const world = worlds[index];
  const from = currentIndex < 0 ? opening : heroPose(worlds[currentIndex], config);
  navigation.setRoute(makePath(from, heroPose(world, config), worlds), world);
  app.dataset.world = world.id;
  void settle(true);
}
ui.begin.addEventListener('click', () => start(0));
ui.skip.addEventListener('click', () => void settle(true));
ui.previous.addEventListener('click', () => start(currentIndex - 1));
ui.next.addEventListener('click', () => {
  if (state !== 'settled') return;
  if (currentIndex === worlds.length - 1) {
    state = 'complete';
    soundtrack.finish();
    ui.complete();
    updateControls();
  } else start(currentIndex + 1);
});
ui.mapToggle.addEventListener('click', () => setMapMode(true));
ui.mapReturn.addEventListener('click', () => {
  setMapMode(false);
  if (state === 'settled') soundtrack.engage();
});
ui.mapText.addEventListener('click', () => { setMapMode(false); setTextMode(true); });
function replayOpening() {
  if (state === 'travelling') return;
  soundtrack.reset();
  setMapMode(false);
  if (textMode) setTextMode(false);
  ++token;
  currentIndex = -1;
  state = 'opening';
  delete app.dataset.world;
  plates.endDeparture();
  approach.clear();
  scene?.clearMotion();
  delete sceneContainer.dataset.phase;
  ui.opening();
  updateControls();
  navigation.setRoute(firstPath, worlds[0]);
  navigation.programmed();
  plates.prepare(config.arrival.platePath).then(image => { if (state === 'opening') plates.show(image, config.arrival.plateFocus); }).catch(() => { setTextMode(true); ui.fallback('Opening artwork could not load. The reading view remains available.'); });
  if (!textMode) scene?.render(opening);
  ui.begin.focus();
}
ui.replay.addEventListener('click', replayOpening);
ui.closingReplay.addEventListener('click', replayOpening);
ui.closingMap.addEventListener('click', () => {
  if (state !== 'complete') return;
  // Retain the last selected record and the user's presentation preference.
  state = 'settled';
  ui.settled(worlds[currentIndex]);
  updateControls();
  setMapMode(true);
});
ui.modeToggle.addEventListener('click', () => setTextMode(!textMode));
ui.motionToggle.addEventListener('click', () => {
  motionOverride = !reducedMotion;
  reducedMotion = motionOverride;
  ui.setReducedMotion(reducedMotion);
  if (reducedMotion && state === 'travelling') void settle(true);
});
motionMedia.addEventListener('change', event => {
  if (motionOverride !== null) return;
  reducedMotion = event.matches;
  ui.setReducedMotion(reducedMotion);
  if (reducedMotion && state === 'travelling') void settle(true);
});
window.addEventListener('resize', () => scene?.resize());
ui.setReducedMotion(reducedMotion);
updateControls();
plates.prepare(config.arrival.platePath).then(image => { if (state === 'opening') plates.show(image, config.arrival.plateFocus); }).catch(() => { setTextMode(true); ui.fallback('Opening artwork could not load. The reading view remains available.'); });
cockpit.addEventListener('error', () => { setTextMode(true); ui.fallback('Cinematic imagery is unavailable. The reading view remains available.'); });
scene = createScene(sceneContainer, config, failure);
if (scene && !textMode) scene.render(opening);
