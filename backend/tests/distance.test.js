'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { distanceInKm } = require('../utils/distance');

test('same coordinates have zero distance', () => {
  assert.equal(distanceInKm(27.4924, 77.6737, 27.4924, 77.6737), 0);
});

test('one degree of longitude at the equator is about 111.2 km', () => {
  assert.ok(Math.abs(distanceInKm(0, 0, 0, 1) - 111.195) < 0.1);
});

test('delivery radius can distinguish points just inside and outside 10 km', () => {
  const inside = distanceInKm(0, 0, 0, 0.089);
  const outside = distanceInKm(0, 0, 0, 0.091);
  assert.ok(inside < 10);
  assert.ok(outside > 10);
});

test('antipodal coordinates remain finite despite floating-point rounding', () => {
  const distance = distanceInKm(0, 0, 0, 180);
  assert.ok(Number.isFinite(distance));
  assert.ok(distance > 20000);
});
