import { publicAssetPath } from './scene/plates.js';

// Positions and crops are calibrated against the owner-approved HTML visual reference.
const layout = [
  ['ai', 9, 48, 138, 435.42, '92.31% 51.89%', '#82c4ff', 'bottom'],
  ['earth-space', 25, 24, 124, 442.33, '91.19% 52.04%', '#70c8e8', 'top'],
  ['research', 25, 71, 124, 409.80, '83.39% 51.78%', '#83d8b8', 'bottom'],
  ['writing-reason', 45, 30, 120, 448.26, '83.10% 53.96%', '#c6b0f8', 'top'],
  ['writing-reflection', 50, 66, 108, 448.26, '90.88% 52.20%', '#eeb396', 'bottom'],
  ['engineering', 68, 24, 125, 435.42, '91.23% 52.24%', '#dfa06a', 'top'],
  ['education', 70, 71, 119, 437.70, '92.48% 51.70%', '#8bd3ff', 'bottom'],
  ['oort', 90, 47, 146, 269.68, '87.93% 49.89%', '#c1b6ec', 'bottom']
];

export function createStarMap(worlds, onSelect) {
  const chart = document.querySelector('#map-chart');
  const routes = document.querySelector('#map-routes');
  const nodes = layout.map(([id, x, y, size, zoom, pos, glow, side]) => {
    const world = worlds.find(item => item.id === id);
    const button = document.createElement('button');
    button.type = 'button';
    button.className = `map-node ${side}${id === 'oort' ? ' oort' : ''}`;
    button.dataset.world = id;
    button.style.setProperty('--x', `${x}%`);
    button.style.setProperty('--y', `${y}%`);
    button.style.setProperty('--size', `${size}px`);
    button.style.setProperty('--zoom', `${zoom}%`);
    button.style.setProperty('--pos', pos);
    button.style.setProperty('--glow', glow);
    button.style.setProperty('--img', `url("${publicAssetPath(`assets/cinematic/${id}-approach.webp`)}")`);
    const disc = document.createElement('span'); disc.className = 'map-disc'; disc.setAttribute('aria-hidden', 'true');
    const name = document.createElement('span'); name.className = 'map-name'; name.textContent = world.label;
    button.append(disc, name);
    button.setAttribute('aria-label', `Go directly to ${world.label}`);
    button.addEventListener('click', () => onSelect(world));
    chart.append(button);
    return button;
  });
  function update(currentId) {
    for (const node of nodes) {
      const current = node.dataset.world === currentId;
      node.classList.toggle('current', current);
      if (current) node.setAttribute('aria-current', 'location');
      else node.removeAttribute('aria-current');
    }
  }
  function drawRoutes() {
    routes.replaceChildren();
    if (matchMedia('(max-width: 950px)').matches) return;
    const box = chart.getBoundingClientRect();
    const coords = nodes.map(node => {
      const bounds = node.getBoundingClientRect();
      return [bounds.x + bounds.width / 2 - box.x, bounds.y + bounds.height / 2 - box.y, bounds.width / 2];
    });
    for (let index = 0; index < coords.length - 1; index++) {
      const [x, y, radius] = coords[index];
      const [nextX, nextY, nextRadius] = coords[index + 1];
      const angle = Math.atan2(nextY - y, nextX - x);
      const length = Math.max(0, Math.hypot(nextX - x, nextY - y) - radius - nextRadius + 12);
      const route = document.createElement('span'); route.className = 'map-route';
      route.style.setProperty('--x', `${x + (radius - 6) * Math.cos(angle)}px`);
      route.style.setProperty('--y', `${y + (radius - 6) * Math.sin(angle)}px`);
      route.style.setProperty('--length', `${length}px`);
      route.style.setProperty('--angle', `${angle * 180 / Math.PI}deg`);
      routes.append(route);
    }
  }
  window.addEventListener('resize', drawRoutes);
  return { update, drawRoutes };
}
