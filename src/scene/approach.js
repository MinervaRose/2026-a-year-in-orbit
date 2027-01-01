import { publicAssetPath } from './plates.js';
import { smoothstep } from './voyage.js';

// Reuse for any destination with an approved distant approach plate and focal point.
export function createApproachLayer(container) {
  const image = document.createElement('img');
  image.alt = '';
  image.decoding = 'async';
  image.draggable = false;
  container.append(image);

  async function prepare(path) {
    const candidate = new Image();
    candidate.fetchPriority = 'high';
    candidate.src = publicAssetPath(path);
    await candidate.decode();
    return candidate;
  }

  function show(candidate, focus) {
    image.src = candidate.src;
    image.style.objectPosition = `${focus[0] * 100}% ${focus[1] * 100}%`;
    image.style.transformOrigin = `${focus[0] * 100}% ${focus[1] * 100}%`;
    image.style.transform = 'scale(1)';
    container.style.opacity = '0';
    container.hidden = false;
  }

  function render(progress, opacity, push = 1.15) {
    image.style.transform = `scale(${(1 + push * smoothstep(progress)).toFixed(4)})`;
    container.style.opacity = String(smoothstep(opacity));
  }

  function clear() { container.hidden = true; }
  return { prepare, show, render, clear };
}
