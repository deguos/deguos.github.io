import test from 'node:test';
import assert from 'node:assert/strict';
import { computeRefractionState, DEFAULT_REFRACTION_STATE } from './liquidGel.ts';

test('computeRefractionState falls back safely on zero-sized rect', () => {
  const result = computeRefractionState(100, 100, {
    left: 0,
    top: 0,
    width: 0,
    height: 0,
  });
  assert.deepEqual(result, DEFAULT_REFRACTION_STATE);
});

test('computeRefractionState clamps coordinates outside bounds and computes opposite exit caustics', () => {
  const topLeft = computeRefractionState(-50, -20, {
    left: 10,
    top: 20,
    width: 200,
    height: 100,
  });
  assert.equal(topLeft.x, '0.0%');
  assert.equal(topLeft.y, '0.0%');
  assert.equal(topLeft.invX, '100.0%');
  assert.equal(topLeft.invY, '100.0%');
  assert.equal(topLeft.tiltX, '1.50deg');
  assert.equal(topLeft.tiltY, '-1.50deg');

  const bottomRight = computeRefractionState(500, 500, {
    left: 10,
    top: 20,
    width: 200,
    height: 100,
  });
  assert.equal(bottomRight.x, '100.0%');
  assert.equal(bottomRight.y, '100.0%');
  assert.equal(bottomRight.invX, '0.0%');
  assert.equal(bottomRight.invY, '0.0%');
  assert.equal(bottomRight.tiltX, '-1.50deg');
  assert.equal(bottomRight.tiltY, '1.50deg');
});

test('computeRefractionState computes exact midpoint coordinates and directional angle', () => {
  const topCenter = computeRefractionState(110, 20, {
    left: 10,
    top: 20,
    width: 200,
    height: 100,
  });
  assert.equal(topCenter.x, '50.0%');
  assert.equal(topCenter.y, '0.0%');
  assert.equal(topCenter.invX, '50.0%');
  assert.equal(topCenter.invY, '100.0%');
  assert.equal(topCenter.angle, '0deg');

  const rightCenter = computeRefractionState(210, 70, {
    left: 10,
    top: 20,
    width: 200,
    height: 100,
  });
  assert.equal(rightCenter.x, '100.0%');
  assert.equal(rightCenter.y, '50.0%');
  assert.equal(rightCenter.angle, '90deg');
});
