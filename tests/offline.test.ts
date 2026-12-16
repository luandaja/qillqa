// La lista de lo que se guarda para usar el sitio sin conexión.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdirSync, mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { addressOf, listOf } from '../src/offline/armar.mjs';

test('una página se pide por su carpeta', () => {
  assert.deepEqual(['index.html', 'botones/index.html', '404.html', 'a/mi-index.html'].map(addressOf), ['', 'botones/', '404.html', 'a/mi-index.html']);
});

test('lo repetido se baja una vez, lo que no hace falta no entra y un cambio cambia la huella', () => {
  const dir = mkdtempSync(join(tmpdir(), 'qillqa-'));
  mkdirSync(join(dir, 'a'));
  for (const [f, t] of [['index.html', 'hola'], ['a/uno.svg', '<svg/>'], ['a/dos.svg', '<svg/>'], ['a/letra.woff', 'x'], ['a/letra.woff2', 'y'], ['sw.js', 'z'], ['nota.md', 'n']]) writeFileSync(join(dir, f), t);
  const list = listOf(dir);
  assert.deepEqual(list.map((f) => f.paths), [[''], ['a/dos.svg', 'a/uno.svg'], ['a/letra.woff2']]);
  writeFileSync(join(dir, 'index.html'), 'chau');
  const then = listOf(dir);
  assert.notEqual(then[0].hash, list[0].hash);
  assert.equal(then[1].hash, list[1].hash);
});
