import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const M = require('./anim_math.js');

test('clamp and lerp stay within expected bounds', () => {
  assert.equal(M.clamp(5, 0, 1), 1);
  assert.equal(M.clamp(-2, 0, 1), 0);
  assert.equal(M.lerp(10, 20, 0.5), 15);
  assert.equal(M.lerp(10, 20, 2.0), 20);
});

test('easing curves hit exact endpoints and overshoot cleanly', () => {
  assert.equal(M.easeOutCubic(0), 0);
  assert.equal(M.easeOutCubic(1), 1);
  assert.equal(M.easeInOutCubic(0), 0);
  assert.equal(M.easeInOutCubic(1), 1);
  assert.ok(M.easeOutBack(0.6) > 1.0, 'easeOutBack should overshoot above 1');
  assert.ok(Math.abs(M.easeOutBack(1) - 1) < 1e-6);
  assert.ok(M.anticipateOut(0.12) < 0, 'anticipateOut should dip negative first');
  assert.ok(Math.abs(M.anticipateOut(1) - 1) < 1e-6);
});

test('preserveVolumeSquash maintains inverse horizontal-vertical ratio', () => {
  const stretch = M.preserveVolumeSquash(1.25, 1.0);
  assert.ok(Math.abs(stretch.sx * stretch.sy - 1.0) < 1e-6);
  const squash = M.preserveVolumeSquash(0.8, 1.0);
  assert.ok(Math.abs(squash.sx * squash.sy - 1.0) < 1e-6);
});

test('solveLimb preserves exact bone lengths across arbitrary angles', () => {
  const limb = M.solveLimb(10, -100, 46, 42, 35, -1, 48);
  const d1 = Math.hypot(limb.x1 - limb.x0, limb.y1 - limb.y0);
  const d2 = Math.hypot(limb.x2 - limb.x1, limb.y2 - limb.y1);
  assert.ok(Math.abs(d1 - 46) < 1e-6);
  assert.ok(Math.abs(d2 - 42) < 1e-6);
  assert.equal(limb.endAngle, 35 - 48);
});

test('buildTaperedSegment outputs valid closed SVG path with finite coordinates', () => {
  const d = M.buildTaperedSegment(0, 0, 30, 40, 10, 7);
  assert.ok(d.startsWith('M '));
  assert.ok(d.endsWith(' Z'));
  assert.ok(!d.includes('NaN'));
});

test('secondary physics helpers are deterministic for identical timestamps', () => {
  assert.equal(M.secondarySwing(4.25, 18), M.secondarySwing(4.25, 18));
  assert.equal(M.microSaccade(12.1, 3), M.microSaccade(12.1, 3));
  assert.equal(M.hash01(42), M.hash01(42));
});
