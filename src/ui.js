export function createUI() {
  const app = document.querySelector('#app');
  const title = document.querySelector('#destination-title');
  const status = document.querySelector('#status');
  const subtitle = document.querySelector('#journey-subtitle');
  const context = document.querySelector('#arrival-context');
  const intro = document.querySelector('.intro');
  const archivePanel = document.querySelector('#archive-panel');
  const routeControls = document.querySelector('#route-controls');
  const announcement = document.querySelector('#destination-announcement');
  const begin = document.querySelector('#begin');
  const skip = document.querySelector('#skip');
  const previous = document.querySelector('#previous');
  const next = document.querySelector('#next');
  const replay = document.querySelector('#replay');
  const mapToggle = document.querySelector('#map-toggle');
  const mapReturn = document.querySelector('#map-return');
  const mapText = document.querySelector('#map-text');
  const closingScreen = document.querySelector('#closing-screen');
  const closingTitle = document.querySelector('#closing-title');
  const closingReplay = document.querySelector('#closing-replay');
  const closingMap = document.querySelector('#closing-map');
  const modeToggle = document.querySelector('#mode-toggle');
  const motionToggle = document.querySelector('#motion-toggle');
  return {
    begin, skip, previous, next, replay, mapToggle, mapReturn, mapText, closingReplay, closingMap, modeToggle, motionToggle,
    opening() {
      app.classList.remove('in-flight', 'arrived', 'plate-reveal', 'complete-mode');
      closingScreen.hidden = true;
      intro.className = 'intro';
      title.innerHTML = '<span class="title-year">2026</span><span class="title-name">A YEAR IN ORBIT</span>';
      title.hidden = false; subtitle.hidden = false; context.hidden = true;
      status.textContent = ''; begin.hidden = false; skip.hidden = true;
      archivePanel.hidden = true; announcement.textContent = '';
    },
    travelling(worldLabel) {
      app.classList.add('in-flight'); app.classList.remove('arrived', 'plate-reveal');
      intro.className = 'intro travelling'; title.hidden = true; subtitle.hidden = true;
      context.hidden = true; status.textContent = ''; begin.hidden = true;
      skip.hidden = false; archivePanel.hidden = true;
      document.querySelector('#hud-destination').textContent = worldLabel;
    },
    settled(world) {
      app.classList.remove('in-flight', 'plate-reveal', 'complete-mode');
      closingScreen.hidden = true;
      app.classList.add('arrived'); intro.className = 'intro settled';
      title.textContent = world.label; title.hidden = false; subtitle.hidden = true;
      context.textContent = world.id === 'ai' ? 'MSc AI · Capstone & Defence' : (world.subtitle || '');
      context.hidden = !context.textContent; status.textContent = 'Destination reached';
      begin.hidden = true; skip.hidden = true; archivePanel.hidden = false;
      announcement.textContent = `${world.label}. Destination reached.`;
    },
    controls({ currentIndex, count, state }) {
      routeControls.hidden = state !== 'settled';
      previous.disabled = currentIndex <= 0; next.disabled = state !== 'settled';
      next.textContent = currentIndex === count - 1 ? 'Complete voyage' : 'Next';
    },
    complete() {
      app.classList.add('complete-mode');
      closingScreen.hidden = false;
      archivePanel.hidden = true;
      announcement.textContent = 'Voyage complete.';
      closingTitle.focus();
    },
    fallback(message) { status.textContent = message; },
    setTextMode(enabled) {
      app.classList.toggle('text-mode', enabled);
      modeToggle.setAttribute('aria-pressed', String(enabled));
      modeToggle.textContent = enabled ? 'Cinematic view' : 'Reading view';
    },
    setReducedMotion(enabled) {
      app.classList.toggle('reduce-motion', enabled);
      motionToggle.setAttribute('aria-pressed', String(enabled));
      motionToggle.textContent = enabled ? 'Instant travel' : 'Warp drive';
      motionToggle.setAttribute('aria-label', `Travel mode: ${enabled ? 'Instant travel' : 'Warp drive'}. Activate to switch.`);
    },
    setMapMode(enabled) {
      app.classList.toggle('map-mode', enabled);
      document.querySelector('#star-map').hidden = !enabled;
      mapToggle.hidden = enabled;
    }
  };
}
