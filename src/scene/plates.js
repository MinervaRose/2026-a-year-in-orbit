export function publicAssetPath(path, base = import.meta.env.BASE_URL) {
  return `${base.replace(/\/$/, '')}/${path.replace(/^\/+/, '')}`;
}

export function createPlates(container, base = import.meta.env.BASE_URL) {
  const image = document.createElement('img');
  image.className = 'plate';
  image.alt = '';
  image.decoding = 'async';
  image.fetchPriority = 'high';
  container.append(image);
  let serial = 0;
  async function prepare(path) {
    const candidate = new Image();
    candidate.decoding = 'async';
    candidate.src = publicAssetPath(path, base);
    await candidate.decode();
    return candidate;
  }
  function show(candidate, focus, motion = false, opacity = 1) {
    serial++;
    image.src = candidate.src;
    image.style.objectPosition = `${focus[0] * 100}% ${focus[1] * 100}%`;
    image.classList.toggle('settling', motion);
    container.style.opacity = String(opacity);
    container.hidden = false;
  }
  function setOpacity(opacity) { container.style.opacity = String(Math.max(0, Math.min(1, opacity))); }
  function hide() { serial++; container.hidden = true; image.classList.remove('settling'); }
  function dispose() { serial++; image.remove(); }
  return { prepare, show, setOpacity, hide, dispose, get serial() { return serial; } };
}
