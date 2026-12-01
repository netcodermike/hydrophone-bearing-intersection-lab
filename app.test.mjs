import test from 'node:test';
import assert from 'node:assert/strict';
import { bearingDemo, intersectRays } from './app.mjs';

test('symmetric synthetic bearings intersect halfway across the baseline', () => {
  const report = bearingDemo(-6, 6, 45, -45, 6);
  assert.equal(report.state, 'fixed');
  assert.ok(Math.abs(report.point[0]) < 1e-8);
  assert.ok(Math.abs(report.point[1] - 6) < 1e-8);
  assert.ok(Math.abs(report.angle - 90) < 1e-8);
});

test('widening uncertainty increases the overlap and zero uncertainty leaves no area', () => {
  const narrow = bearingDemo(-6, 6, 45, -45, 3);
  const wide = bearingDemo(-6, 6, 45, -45, 10);
  const exact = bearingDemo(-6, 6, 45, -45, 0);
  assert.ok(narrow.overlapArea > 0);
  assert.ok(wide.overlapArea > narrow.overlapArea);
  assert.ok(exact.overlapArea < 1e-8);
});

test('parallel, outward-facing, and coincident examples have no unique fix', () => {
  assert.equal(bearingDemo(-6, 6, 12, 12, 2).state, 'parallel');
  assert.equal(bearingDemo(-6, 6, -45, 45, 2).state, 'behind');
  assert.equal(intersectRays({ position: [0, 0], bearing: 45 }, { position: [0, 0], bearing: -45 }).state, 'coincident');
  assert.throws(() => bearingDemo(-9, 9, 45, -45, 20), /outside/);
});
