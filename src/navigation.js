import { length, samplePath, subtract } from './scene/voyage.js';

// One fictional scale for every route: one scene unit of camera travel is 0.1 pc.
const PARSECS_PER_SCENE_UNIT = 0.1;

export function createNavigation(path, destination) {
  const state = document.querySelector('#navigation-state');
  const name = document.querySelector('#navigation-destination');
  const distance = document.querySelector('#distance-value');
  const warp = document.querySelector('#warp-value');
  const route = document.querySelector('#route-value');
  name.textContent = destination.label;

  let cumulative, total;
  function setRoute(nextPath, nextDestination) {
    name.textContent = nextDestination.label;
    const samples = Array.from({ length: 121 }, (_, index) => samplePath(nextPath, index / 120).position);
    cumulative = [0];
    for (let index = 1; index < samples.length; index++) cumulative.push(cumulative[index - 1] + length(subtract(samples[index], samples[index - 1])));
    total = cumulative.at(-1);
    distance.textContent = `${(total * PARSECS_PER_SCENE_UNIT).toFixed(2)} pc`;
    warp.textContent = '0%'; route.textContent = '0%';
  }
  let announced = 'Destination programmed';
  function setState(message) {
    if (message !== announced) { state.textContent = message; announced = message; }
  }
  function update(progress, intensity, phase) {
    const position = Math.min(120, Math.max(0, progress * 120));
    const whole = Math.floor(position);
    const travelled = whole === 120 ? total : cumulative[whole] + (cumulative[whole + 1] - cumulative[whole]) * (position - whole);
    const remaining = Math.max(0, (total - travelled) * PARSECS_PER_SCENE_UNIT);
    distance.textContent = `${remaining.toFixed(2)} pc`;
    warp.textContent = `${Math.round(intensity * 100)}%`;
    route.textContent = `${Math.round(progress * 100)}%`;
    if (phase === 'warp') setState('Warp transit');
    else if (phase === 'approach') setState('Orbital approach');
    else setState('Flight engaged');
  }
  setRoute(path, destination);
  return {
    setRoute,
    programmed() { setState('Destination programmed'); },
    engage() { update(0, 0, 'departure'); },
    update,
    settle() { distance.textContent = '0.00 pc'; warp.textContent = '0%'; route.textContent = '100%'; setState('Destination reached'); }
  };
}
