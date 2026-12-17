import { test } from 'node:test';
import assert from 'node:assert/strict';
import { siguiente } from '../tools/version.mjs';
import pkg from '../package.json';

test('la versión sube sola: un merge sube el del medio y un commit suelto el último', () => {
  assert.equal(siguiente('2.4.0', 'minor'), '2.5.0');
  assert.equal(siguiente('2.4.3', 'minor'), '2.5.0');
  assert.equal(siguiente('2.4.0', 'patch'), '2.4.1');
  assert.equal(siguiente('2.0.0-beta.1', 'patch'), '2.0.1', 'el sufijo se va');
  assert.equal(siguiente('2.9.0', 'minor'), '2.10.0');
});

test('package.json lleva una versión que la herramienta entiende', () => {
  assert.match(pkg.version, /^\d+\.\d+\.\d+$/);
});
