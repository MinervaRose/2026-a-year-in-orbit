import test from 'node:test';
import assert from 'node:assert/strict';
import { warpEnvelope, warpVisibility } from '../src/scene/voyage.js';
import { createWarpLayer } from '../src/scene/warp.js';

test('warp coverage stays opaque during deceleration and the approach', () => {
  assert.equal(warpVisibility(0), 0);
  assert.ok(warpVisibility(1.75) > 0 && warpVisibility(1.75) < 1);
  for (const seconds of [2.5, 3.8, 4.5, 5.55, 6, 8.9]) {
    assert.equal(warpVisibility(seconds), 1);
  }
  assert.equal(warpEnvelope(6), 0);
  assert.equal(warpVisibility(6), 1);
});

test('animated warp phases cannot expose a transparent base at zero velocity', () => {
  const originalDocument = globalThis.document;
  function element() {
    return {
      style: {}, children: [], hidden: false,
      append(child) { this.children.push(child); },
      setAttribute() {}, remove() {}
    };
  }
  globalThis.document = { createElement: element };
  try {
    const container = element();
    const warp = createWarpLayer(container, '/warp-tunnel.webp');
    const layer = container.children[0];
    assert.equal(layer.style.backgroundColor, '#060817');
    assert.equal(layer.children[0].style.opacity, '1');

    // Exercise many phase resets and the entire deceleration-to-approach gap.
    for (let frame = 0; frame < 360; frame++) {
      const seconds = 2.5 + frame / 60;
      warp.render(1 / 60, warpEnvelope(seconds), warpVisibility(seconds));
      assert.equal(layer.hidden, false);
      assert.equal(layer.style.opacity, '1');
      assert.equal(layer.children[0].style.opacity, '1');
    }
    warp.clear();
    assert.equal(layer.hidden, true);
    assert.equal(layer.style.opacity, '0');
  } finally {
    if (originalDocument === undefined) delete globalThis.document;
    else globalThis.document = originalDocument;
  }
});
