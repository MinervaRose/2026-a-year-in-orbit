export function createWarpLayer(container, assetPath) {
  const layer = document.createElement('div');
  layer.className = 'warp-layer';
  layer.hidden = true;
  layer.setAttribute('aria-hidden', 'true');
  // Opaque fallback also prevents the departed plate leaking through
  // if the authored texture has not decoded yet.
  layer.style.backgroundColor = '#060817';
  const images = ['warp-base', 'warp-phase', 'warp-phase'].map(className => {
    const image = document.createElement('img');
    image.className = className;
    image.src = assetPath;
    image.alt = '';
    image.decoding = 'async';
    image.draggable = false;
    layer.append(image);
    return image;
  });
  container.append(layer);
  images[0].style.opacity = '1';
  let travel = 0;
  function render(delta, intensity, opacity = (intensity - .08) / .62) {
    const visible = Math.max(0, Math.min(1, opacity));
    if (visible <= .001) { clear(); return; }
    layer.hidden = false;
    layer.style.opacity = String(visible);
    travel = (travel + Math.min(delta, .1) * (.13 + .48 * intensity)) % 1;
    for (let index = 1; index < 3; index++) {
      const phase = (travel + (index === 2 ? .5 : 0)) % 1;
      const envelope = Math.sin(Math.PI * phase) ** 2;
      images[index].style.transform = `scale(${(1 + .38 * phase).toFixed(4)})`;
      images[index].style.opacity = String(Math.min(1, 1.25 * envelope));
    }
  }
  function clear() { layer.hidden = true; layer.style.opacity = '0'; }
  return { render, clear, resize() {}, dispose() { layer.remove(); } };
}
