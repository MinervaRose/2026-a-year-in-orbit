import test from 'node:test';
import assert from 'node:assert/strict';
import { createUI } from '../src/ui.js';
import { createPlates } from '../src/scene/plates.js';
import config from '../data/worlds.json' with { type: 'json' };

function element() {
  const classes = new Set();
  const properties = new Map();
  return {
    children: [], hidden: false, disabled: false, textContent: '', src: '',
    classList: {
      add: (...names) => names.forEach(name => classes.add(name)),
      remove: (...names) => names.forEach(name => classes.delete(name)),
      contains: name => classes.has(name),
      toggle(name, force = !classes.has(name)) {
        if (force) classes.add(name); else classes.delete(name);
        return force;
      }
    },
    style: {
      setProperty: (name, value) => properties.set(name, value),
      removeProperty: name => properties.delete(name),
      getPropertyValue: name => properties.get(name) || ''
    },
    append(child) { this.children.push(child); },
    focus() { this.focused = true; },
    setAttribute(name, value) { this[name] = value; }
  };
}

test('last destination offers voyage completion, with a reversible closing screen', () => {
  const original = globalThis.document;
  const elements = new Map();
  function get(selector) {
    if (!elements.has(selector)) elements.set(selector, element());
    return elements.get(selector);
  }
  globalThis.document = { querySelector: get };
  try {
    const ui = createUI();
    const world = config.worlds.at(-1);
    assert.equal(world.id, 'oort');
    assert.equal(world.label, 'Hackathons & Explorations');
    ui.settled(world);
    ui.controls({ currentIndex: 6, count: 8, state: 'settled' });
    assert.equal(ui.next.textContent, 'Next');
    assert.equal(get('#destination-title').textContent, world.label);
    ui.controls({ currentIndex: 7, count: 8, state: 'settled' });
    assert.equal(ui.next.disabled, false);
    assert.equal(ui.next.textContent, 'Complete voyage');
    ui.complete();
    ui.controls({ currentIndex: 7, count: 8, state: 'complete' });
    assert.equal(get('#app').classList.contains('complete-mode'), true);
    assert.equal(get('#closing-screen').hidden, false);
    assert.equal(get('#archive-panel').hidden, true);
    assert.equal(get('#route-controls').hidden, true);
    assert.equal(get('#closing-title').focused, true);
    ui.settled(world);
    assert.equal(get('#closing-screen').hidden, true);
    assert.equal(get('#archive-panel').hidden, false);
    ui.setTextMode(true);
    assert.equal(ui.modeToggle.textContent, 'Cinematic view');
    ui.setTextMode(false);
    assert.equal(ui.modeToggle.textContent, 'Reading view');
    ui.complete();
    ui.opening();
    assert.equal(get('#app').classList.contains('complete-mode'), false);
    assert.equal(get('#closing-screen').hidden, true);
    assert.equal(ui.begin.hidden, false);
    ui.controls({ currentIndex: -1, count: 8, state: 'opening' });
    ui.setTextMode(true);
    assert.equal(get('#app').classList.contains('text-mode'), true);
    assert.match(get('#destination-title').innerHTML, /A YEAR IN ORBIT/);
    assert.equal(ui.begin.hidden, false);
    assert.equal(get('#archive-panel').hidden, true);
    assert.equal(get('#route-controls').hidden, true);
    ui.setTextMode(false);
    assert.equal(get('#app').classList.contains('text-mode'), false);
    assert.equal(ui.begin.hidden, false);
  } finally { globalThis.document = original; }
});

test('departure animates only the outgoing plate and is cleared after arrival commits', () => {
  const original = globalThis.document;
  globalThis.document = { createElement: element };
  try {
    const container = element();
    const plates = createPlates(container, '/');
    const [outgoing, incoming] = container.children;
    plates.show({ src: '/first.webp' }, [.5, .5]);
    plates.beginDeparture();
    assert.equal(outgoing.classList.contains('departing'), true);
    assert.equal(incoming.classList.contains('departing'), false);
    assert.equal(container.classList.contains('departure-hold'), true);
    assert.equal(container.style.getPropertyValue('--departure-image'), 'url("/first.webp")');
    plates.show({ src: '/second.webp' }, [.8, .5], false, 0);
    assert.equal(incoming.classList.contains('departing'), false);
    plates.setOpacity(1);
    plates.commit();
    plates.endDeparture();
    assert.equal(outgoing.hidden, true);
    assert.equal(outgoing.classList.contains('departing'), false);
    assert.equal(incoming.hidden, false);
    assert.equal(incoming.style.opacity, '1');
    assert.equal(container.classList.contains('departure-hold'), false);
    assert.equal(container.style.getPropertyValue('--departure-image'), '');
    plates.beginDeparture();
    assert.equal(incoming.classList.contains('departing'), true);
    assert.equal(outgoing.classList.contains('departing'), false);
  } finally { globalThis.document = original; }
});
