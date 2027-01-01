export function createUI() {
  const title = document.querySelector('#destination-title');
  const status = document.querySelector('#status');
  const begin = document.querySelector('#begin');
  const skip = document.querySelector('#skip');
  const intro = document.querySelector('.intro');
  const app = document.querySelector('#app');
  const subtitle = document.querySelector('#journey-subtitle');
  const context = document.querySelector('#arrival-context');
  const previous = document.querySelector('#previous');
  const next = document.querySelector('#next');
  const destination = document.querySelector('#destination');
  const replay = document.querySelector('#replay');
  const controls = document.querySelector('#route-controls');
  return {
    begin, skip, previous, next, destination, replay,
    opening() { app.classList.remove('in-flight', 'arrived', 'plate-reveal'); intro.className = 'intro'; title.innerHTML = '<span class="title-year">2026</span><span class="title-name">A YEAR IN ORBIT</span>'; title.hidden = false; subtitle.hidden = false; context.hidden = true; status.textContent = ''; begin.hidden = false; skip.hidden = true; },
    travelling() { app.classList.add('in-flight'); app.classList.remove('arrived', 'plate-reveal'); intro.className = 'intro travelling'; title.hidden = true; subtitle.hidden = true; context.hidden = true; status.textContent = ''; begin.hidden = true; skip.hidden = false; },
    settled(world) { app.classList.remove('in-flight', 'plate-reveal'); app.classList.add('arrived'); intro.className = 'intro settled'; title.textContent = world.label; title.hidden = false; subtitle.hidden = true; context.textContent = world.id === 'ai' ? 'MSc AI · Capstone & Defence' : (world.subtitle || ''); context.hidden = !context.textContent; status.textContent = 'Destination reached'; begin.hidden = true; skip.hidden = true; },
    controls({ currentIndex, count, state }) { controls.hidden = state !== 'settled'; previous.disabled = currentIndex <= 0; next.disabled = currentIndex >= count - 1; next.textContent = currentIndex === count - 2 ? 'Continue to Oort' : 'Continue'; if (currentIndex >= 0) destination.selectedIndex = currentIndex; },
    fallback(message) { status.textContent = message; }
  };
}
