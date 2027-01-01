import test from 'node:test';
import assert from 'node:assert/strict';
import { createSoundtrack } from '../src/soundtrack.js';

function setup(initial = null, reject = false) {
  function eventTarget() {
    const listeners = new Map();
    return {
      addEventListener(type, cb) { listeners.set(type, cb); },
      fire(type) { listeners.get(type)?.(); },
      setAttribute(name, value) { this[name] = value; }
    };
  }
  const audio = Object.assign(eventTarget(), {
    paused: true, currentTime: 0, volume: 1, plays: 0, pauses: 0,
    play() {
      this.plays++;
      if (reject) return Promise.reject(new Error('play blocked'));
      this.paused = false;
      return Promise.resolve();
    },
    pause() { this.pauses++; this.paused = true; }
  });
  const buttons = Array.from({ length: 3 }, eventTarget);
  const timers = new Map();
  let stored = initial;
  let id = 0;
  const controller = createSoundtrack(audio, buttons, {
    storage: { getItem: () => stored, setItem: (_, value) => { stored = value; } },
    setInterval(fn) { timers.set(++id, fn); return id; },
    clearInterval(key) { timers.delete(key); }
  });
  return { audio, buttons, timers, controller, stored: () => stored };
}

test('music begins on voyage engagement only and survives further navigation without restarting', async () => {
  const { audio, buttons, controller, stored } = setup();
  assert.equal(audio.plays, 0);
  assert.equal(audio.loop, true);
  assert.equal(audio.volume, .42);
  buttons[0].fire('click');
  assert.equal(stored(), 'off');
  buttons[1].fire('click');
  assert.equal(stored(), 'on');
  assert.equal(audio.plays, 0);
  controller.engage();
  assert.equal(audio.plays, 1);
  audio.currentTime = 31;
  await Promise.resolve();
  controller.engage();
  assert.equal(audio.plays, 1);
  assert.equal(audio.currentTime, 31);
  buttons[1].fire('click');
  assert.equal(audio.paused, true);
  assert.equal(stored(), 'off');
  assert.ok(buttons.every(button => button.textContent === 'Music off' && button['aria-pressed'] === 'false'));
  buttons[2].fire('click');
  assert.equal(audio.plays, 2);
  assert.equal(audio.currentTime, 31);
  assert.ok(buttons.every(button => button.textContent === 'Music on'));
});

test('finishing fades and resets the soundtrack; replay waits for a new engagement', async () => {
  const { audio, timers, controller } = setup();
  controller.engage();
  audio.currentTime = 67;
  await Promise.resolve();
  controller.finish();
  assert.equal(timers.size, 1);
  for (let i = 0; i < 7; i++) [...timers.values()][0]();
  assert.ok(audio.volume < .42 && audio.volume > 0);
  for (let i = 7; i < 15; i++) [...timers.values()][0]();
  assert.equal(timers.size, 0);
  assert.equal(audio.paused, true);
  assert.equal(audio.currentTime, 0);
  controller.engage();
  assert.equal(audio.plays, 2);
  controller.finish();
  controller.engage();
  assert.equal(timers.size, 0);
  assert.equal(audio.paused, false);
  controller.reset();
  assert.equal(audio.paused, true);
  assert.equal(audio.currentTime, 0);
});

test('stored mute preference is respected and missing media or blocked playback never interrupts the voyage', async () => {
  const { audio, buttons, controller } = setup('off');
  controller.engage();
  assert.equal(audio.plays, 0);
  buttons[0].fire('click');
  assert.equal(audio.plays, 1);
  audio.fire('error');
  assert.equal(audio.paused, true);
  assert.ok(buttons.every(button => button.disabled && button.textContent === 'Music unavailable'));
  controller.engage();
  assert.equal(audio.plays, 1);
  const blocked = setup(null, true);
  blocked.controller.engage();
  await Promise.resolve();
  await Promise.resolve();
  assert.equal(blocked.buttons[0].textContent, 'Music off');
  assert.equal(blocked.buttons[0].disabled, false);
});
