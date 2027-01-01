const EPS = 1e-8;

export function add(a, b) { return a.map((v, i) => v + b[i]); }
export function subtract(a, b) { return a.map((v, i) => v - b[i]); }
export function scale(a, k) { return a.map(v => v * k); }
export function length(a) { return Math.hypot(...a); }
export function normalize(a) { const n = length(a); return n > EPS ? scale(a, 1 / n) : [1, 0, 0]; }
export function lerp(a, b, t) { return a.map((v, i) => v + (b[i] - v) * t); }
export function smoothstep(t) { const x = Math.max(0, Math.min(1, t)); return x * x * (3 - 2 * x); }

export function flightPhase(seconds) {
  if (seconds < 1) return 'departure';
  if (seconds < 2.5) return 'acceleration';
  if (seconds < 4.5) return 'warp';
  if (seconds < 6) return 'deceleration';
  return 'approach';
}

export function warpEnvelope(seconds) {
  return smoothstep((seconds - 1) / 1.5) * (1 - smoothstep((seconds - 4.5) / 1.5));
}

// Visual coverage is separate from warp velocity. Once established, keep
// the warp opaque underneath approach/arrival until settlement commits.
export function warpVisibility(seconds) {
  const acceleration = smoothstep((seconds - 1) / 1.5);
  return Math.max(0, Math.min(1, (acceleration - .08) / .62));
}

export function heroPose(world, config) {
  const outward = normalize(subtract(world.center, config.star.center));
  const distance = world.kind === 'planet' ? world.radius * world.heroDistanceRadii : world.viewDistance;
  const position = add(world.center, add(scale(outward, -distance * .32), [0, distance * .23, distance * .78]));
  return { position, target: [...world.center] };
}

export function openingPose(config) {
  return { position: [...config.arrival.position], target: [...config.arrival.target] };
}

export function makePath(from, to, worlds, clearance = .4) {
  const midpoint = lerp(from.position, to.position, .5);
  const raised = Math.max(from.position[1], to.position[1], ...worlds.filter(w => w.kind === 'planet').map(w => w.center[1] + w.radius + clearance)) + 3;
  const via = [midpoint[0], raised, midpoint[2]];
  return { from, via, to };
}

export function samplePath(path, progress) {
  const t = smoothstep(progress);
  const position = add(add(scale(path.from.position, (1 - t) ** 2), scale(path.via, 2 * (1 - t) * t)), scale(path.to.position, t ** 2));
  return { position, target: lerp(path.from.target, path.to.target, t) };
}

export function closestDistanceToWorld(path, world, steps = 80) {
  let minimum = Infinity;
  for (let i = 0; i <= steps; i++) minimum = Math.min(minimum, length(subtract(samplePath(path, i / steps).position, world.center)));
  return minimum;
}
