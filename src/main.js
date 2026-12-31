import './styles.css';
import config from '../data/worlds.json';
import { createScene } from './scene/renderer.js';
import { createPlates, publicAssetPath } from './scene/plates.js';
import { createApproachLayer } from './scene/approach.js';
import { heroPose, makePath, openingPose, samplePath, subtract, normalize, scale, smoothstep, flightPhase, warpEnvelope } from './scene/voyage.js';
import { createUI } from './ui.js';
import { createNavigation } from './navigation.js';

const ui = createUI();
const plateLayer = document.querySelector('#plates');
const app = document.querySelector('#app');
const veil = document.querySelector('#veil');
const sceneContainer = document.querySelector('#scene');
const plates = createPlates(plateLayer);
const approach = createApproachLayer(document.querySelector('#approach'));
const ai = config.worlds.find(world => world.id === 'ai');
const start = openingPose(config);
const end = heroPose(ai, config);
const path = makePath(start, end, config.worlds);
const navigation = createNavigation(path, ai);
const cockpit = document.querySelector('#cockpit');
cockpit.src = publicAssetPath('assets/cinematic/cockpit-overlay.webp');
cockpit.fetchPriority = 'high';
let reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
const motionMedia = matchMedia('(prefers-reduced-motion: reduce)');
let state = 'opening';
let token = 0;
let frame = 0;
let scene = null;
let aiImage = null;
let approachImage = null;
let arrivalShown = false;
let openingHidden = false;
let approachShown = false;

function failure(error) {
  scene = null;
  cancelAnimationFrame(frame);
  if (state === 'travelling') settle();
  ui.fallback(`3D is unavailable. ${aiImage ? 'The arrival artwork remains available.' : 'Loading arrival artwork…'}`);
  console.warn('Transit renderer unavailable:', error.message);
}

function wait(ms) { return new Promise(resolve => setTimeout(resolve, ms)); }
function dark(on) { veil.classList.toggle('visible', on); }
async function settle() {
  const current = ++token;
  state = 'settled';
  cancelAnimationFrame(frame);
  scene?.clearMotion();
  approach.clear();
  navigation.settle();
  delete sceneContainer.dataset.phase;
  if (!aiImage) dark(true);
  if (current !== token) return;
  try {
    aiImage ??= await plates.prepare(ai.platePath);
    if (current !== token) return;
    plates.show(aiImage, ai.plateFocus);
    arrivalShown = true;
    ui.settled(ai.label);
  } catch {
    ui.settled(ai.label);
    ui.fallback('Arrival artwork could not load. The archive is temporarily unavailable in this preview.');
  }
  scene?.resize();
  if (current === token) dark(false);
}

async function begin() {
  if (state !== 'opening') return;
  state = 'travelling';
  const current = ++token;
  ui.travelling(ai.label);
  navigation.engage();
  scene?.resize();
  const loading = Promise.all([
    plates.prepare(ai.platePath).then(image => { aiImage = image; }).catch(() => {}),
    approach.prepare('assets/cinematic/ai-approach.webp').then(image => { approachImage = image; }).catch(() => ui.fallback('Approach artwork could not load.'))
  ]);
  if (reducedMotion || !scene) { await settle(); return; }
  scene.render(start);
  await wait(380);
  if (current !== token) return;
  let elapsed = 0;
  let last = performance.now();
  let previousPose = start;
  const duration = 9000 - 380;
  function tick(now) {
    if (current !== token) return;
    if (document.hidden) { last = now; frame = requestAnimationFrame(tick); return; }
    const realDelta = Math.max(0, now - last);
    const delta = Math.min(250, realDelta);
    last = now;
    elapsed += Math.min(1000, realDelta);
    const progress = Math.min(1, elapsed / duration);
    const seconds = (elapsed + 380) / 1000;
    const phase = flightPhase(seconds);
    sceneContainer.dataset.phase = phase;
    const pose = samplePath(path, progress);
    const direction = normalize(subtract(pose.position, previousPose.position));
    const transit = warpEnvelope(seconds);
    navigation.update(progress, transit, seconds >= 5.55 ? 'approach' : phase);
    if (seconds >= 2.45 && !openingHidden) { plates.hide(); openingHidden = true; }
    const forward = normalize(subtract(pose.target, pose.position));
    const right = normalize([-forward[2], 0, forward[0]]);
    const framing = sceneContainer.clientWidth >= 700 ? 1.2 * smoothstep(progress) : 0;
    const framedPose = { position: pose.position, target: subtract(pose.target, scale(right, framing)) };
    const plateBlend = aiImage ? smoothstep((seconds - 8.05) / .85) : 0;
    scene.render(framedPose, delta / 1000, { direction, intensity: transit, phase, seconds, targetId: ai.id, focus: smoothstep((seconds - 5.4) / .9), plateBlend });
    if (seconds >= 5.55 && approachImage) {
      if (!approachShown) { approach.show(approachImage, [.82, .5]); approachShown = true; }
      approach.render((seconds - 5.65) / 2.65, (seconds - 5.55) / .6);
    }
    if (seconds >= 8.05 && aiImage) {
      if (!arrivalShown) { app.classList.add('plate-reveal'); plates.show(aiImage, ai.plateFocus, false, 0); arrivalShown = true; }
      plates.setOpacity(plateBlend);
    }
    previousPose = pose;
    if (elapsed < duration) frame = requestAnimationFrame(tick);
    else { void loading.then(() => settle()); }
  }
  frame = requestAnimationFrame(tick);
}

ui.begin.addEventListener('click', begin);
ui.skip.addEventListener('click', settle);
motionMedia.addEventListener('change', event => { reducedMotion = event.matches; if (reducedMotion && state === 'travelling') settle(); });
window.addEventListener('resize', () => scene?.resize());

plates.prepare(config.arrival.platePath).then(image => {
  if (state === 'opening') plates.show(image, config.arrival.plateFocus);
}).catch(() => ui.fallback('Opening artwork could not load. You can still begin the voyage.'));
scene = createScene(sceneContainer, config, failure);
if (scene) scene.render(start);
