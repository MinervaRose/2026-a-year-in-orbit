import * as THREE from 'three';
import { createStarfield, createWorlds } from './worlds.js';
import { createWarpLayer } from './warp.js';
import { publicAssetPath } from './plates.js';

export function createScene(container, config, onFailure) {
  let renderer;
  try {
    const probe = document.createElement('canvas');
    if (!probe.getContext('webgl2')) throw new Error('WebGL2 is unavailable');
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
  } catch (error) { onFailure(error); return null; }
  renderer.setClearColor('#060817', 0);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.15;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  container.append(renderer.domElement);
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(config.defaults.verticalFovDegrees, 1, config.defaults.near, config.defaults.far);
  const ambient = new THREE.AmbientLight('#E3E6F4', .16);
  const light = new THREE.PointLight(config.star.color, 850, 0, 2);
  light.position.fromArray(config.star.center);
  const starGeometry = new THREE.SphereGeometry(config.star.radius, 48, 32);
  const starMaterial = new THREE.MeshBasicMaterial({ color: config.star.color, toneMapped: false, transparent: true });
  const star = new THREE.Mesh(starGeometry, starMaterial);
  star.position.fromArray(config.star.center);
  star.scale.setScalar(.24);
  const glowCanvas = document.createElement('canvas');
  glowCanvas.width = glowCanvas.height = 256;
  const context = glowCanvas.getContext('2d');
  const gradient = context.createRadialGradient(128, 128, 15, 128, 128, 128);
  gradient.addColorStop(0, 'rgba(255,244,218,.9)');
  gradient.addColorStop(.18, 'rgba(255,224,177,.42)');
  gradient.addColorStop(.48, 'rgba(132,119,164,.10)');
  gradient.addColorStop(1, 'rgba(101,85,143,0)');
  context.fillStyle = gradient; context.fillRect(0, 0, 256, 256);
  const glowTexture = new THREE.CanvasTexture(glowCanvas);
  const glowMaterial = new THREE.SpriteMaterial({ map: glowTexture, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false });
  const glow = new THREE.Sprite(glowMaterial);
  glow.position.copy(star.position);
  glow.scale.setScalar(config.star.radius * 7);
  scene.add(ambient, light, glow, star);
  const stars = createStarfield(scene, config.defaults.starfieldSeed);
  const worldMeshes = createWorlds(scene, config);
  const warp = createWarpLayer(container, publicAssetPath('assets/cinematic/warp-tunnel.webp'));
  let failed = false;
  const handleLost = event => { event.preventDefault(); failed = true; onFailure(new Error('WebGL context lost')); };
  renderer.domElement.addEventListener('webglcontextlost', handleLost);
  function resize() {
    const width = Math.max(1, container.clientWidth), height = Math.max(1, container.clientHeight);
    const phone = width < 700;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, phone ? 1.25 : 1.5));
    renderer.setSize(width, height, false);
    warp.resize();
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
  }
  function render(pose, delta = 0, motion = { direction: [0, 0, -1], intensity: 0 }) {
    if (failed) return;
    camera.position.fromArray(pose.position);
    camera.up.set(0, 1, 0);
    camera.lookAt(...pose.target);
    worldMeshes.update(Math.min(.05, Math.max(0, delta)));
    const intensity = Math.max(0, Math.min(1, motion.intensity));
    ambient.intensity = .16;
    // Route geometry continues to update, but only authored imagery is composited.
    worldMeshes.setFade(0, motion.targetId, motion.focus, motion.passage);
    starMaterial.opacity = 0;
    glowMaterial.opacity = 0;
    light.intensity = 850 * (1 - intensity * .7);
    renderer.render(scene, camera);
    warp.render(delta, intensity, motion.warpVisibility);
  }
  resize();
  return { resize, render, clearMotion() { warp.clear(); }, dispose() {
    renderer.domElement.removeEventListener('webglcontextlost', handleLost);
    worldMeshes.dispose(); stars.dispose(); warp.dispose(); starGeometry.dispose(); starMaterial.dispose(); glowTexture.dispose(); glowMaterial.dispose();
    renderer.dispose(); renderer.domElement.remove();
  } };
}
