export function publicAssetPath(path, base = import.meta.env.BASE_URL) {
  return `${base.replace(/\/$/, '')}/${path.replace(/^\/+/, '')}`;
}

export function createPlates(container, base = import.meta.env.BASE_URL) {
  const images = Array.from({ length: 2 }, () => {
    const image = document.createElement('img');
    image.className = 'plate';
    image.alt = '';
    image.decoding = 'async';
    image.fetchPriority = 'high';
    image.hidden = true;
    container.append(image);
    return image;
  });
  let active = images[0];
  let incoming = images[1];
  async function prepare(path) {
    const candidate = new Image();
    candidate.decoding = 'async';
    candidate.fetchPriority = 'high';
    candidate.src = publicAssetPath(path, base);
    await candidate.decode();
    return candidate;
  }
  function show(candidate, focus, motion = false, opacity = 1) {
    const image = active.hidden || active.src === candidate.src ? active : incoming;
    image.src = candidate.src;
    image.style.objectPosition = `${focus[0] * 100}% ${focus[1] * 100}%`;
    image.classList.toggle('settling', motion);
    image.classList.toggle('incoming', image === incoming);
    image.style.opacity = String(opacity);
    image.hidden = false;
    if (image === incoming && opacity === 1) commit();
  }
  function setOpacity(opacity) { if (!incoming.hidden) incoming.style.opacity = String(Math.max(0, Math.min(1, opacity))); }
  function commit() {
    if (incoming.hidden) return;
    active.hidden = true;
    active.classList.remove('settling');
    [active, incoming] = [incoming, active];
    active.classList.remove('incoming');
    active.style.opacity = '1';
  }
  // Mark only the outgoing, already-visible image. Incoming arrival plates
  // must never inherit the departure animation.
  function beginDeparture() {
    if (active.hidden) return;
    container.style.setProperty('--departure-image', `url(${JSON.stringify(active.src)})`);
    container.style.setProperty('--departure-focus', active.style.objectPosition || 'center');
    container.classList.add('departure-hold');
    active.classList.add('departing');
  }
  function endDeparture() {
    container.classList.remove('departure-hold');
    container.style.removeProperty('--departure-image');
    container.style.removeProperty('--departure-focus');
    for (const image of images) image.classList.remove('departing');
  }
  function dispose() { endDeparture(); for (const image of images) image.remove(); }
  return { prepare, show, setOpacity, commit, beginDeparture, endDeparture, dispose };
}
