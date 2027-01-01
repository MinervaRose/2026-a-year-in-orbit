// One persistent player, independent of the scene renderer and route timing.
const preferenceKey = 'year-in-orbit:music';
const volume = 0.42;

export function createSoundtrack(audio, buttons, options = {}) {
  let storage = options.storage;
  try { storage ??= globalThis.localStorage; } catch { /* Storage is optional. */ }
  const schedule = options.setInterval ?? globalThis.setInterval.bind(globalThis);
  const unschedule = options.clearInterval ?? globalThis.clearInterval.bind(globalThis);
  let enabled = true;
  try { enabled = storage?.getItem(preferenceKey) !== 'off'; } catch { /* Default on. */ }
  let engaged = false;
  let unavailable = false;
  let pending = false;
  let serial = 0;
  let fade = null;

  audio.loop = true;
  audio.volume = volume;
  function refresh() {
    for (const button of buttons) {
      button.disabled = unavailable;
      button.textContent = unavailable ? 'Music unavailable' : enabled ? 'Music on' : 'Music off';
      button.setAttribute('aria-pressed', String(enabled && !unavailable));
      button.setAttribute('aria-label', unavailable ? 'Background music unavailable' : 'Background music');
    }
  }
  function cancelFade() {
    if (fade !== null) unschedule(fade);
    fade = null;
    audio.volume = volume;
  }
  function pause(reset = false) {
    ++serial;
    pending = false;
    audio.pause();
    cancelFade();
    if (reset) {
      try { audio.currentTime = 0; } catch { /* No media loaded yet. */ }
    }
  }
  function play() {
    if (!engaged || !enabled || unavailable || pending || !audio.paused) return;
    const mine = ++serial;
    pending = true;
    // Call play directly within the visitor's gesture, not after a timer.
    try {
      Promise.resolve(audio.play()).then(() => {
        if (mine === serial) pending = false;
      }).catch(() => {
        if (mine !== serial) return;
        pending = false;
        // A browser autoplay restriction is recoverable with an explicit toggle.
        if (!unavailable) {
          enabled = false;
          refresh();
        }
      });
    } catch {
      pending = false;
      enabled = false;
      refresh();
    }
  }
  function engage() {
    engaged = true;
    cancelFade();
    play();
  }
  function toggle() {
    if (unavailable) return;
    enabled = !enabled;
    try { storage?.setItem(preferenceKey, enabled ? 'on' : 'off'); } catch { /* Storage is optional. */ }
    if (!enabled) pause();
    else play();
    refresh();
  }
  function reset() {
    engaged = false;
    pause(true);
  }
  function finish() {
    engaged = false;
    cancelFade();
    if (audio.paused || !enabled || unavailable) { pause(true); return; }
    let step = 0;
    fade = schedule(() => {
      ++step;
      audio.volume = volume * Math.max(0, 1 - step / 15);
      if (step === 15) pause(true);
    }, 100);
  }
  audio.addEventListener('error', () => {
    unavailable = true;
    pause();
    refresh();
  });
  for (const button of buttons) button.addEventListener('click', toggle);
  refresh();
  return { engage, reset, finish };
}
