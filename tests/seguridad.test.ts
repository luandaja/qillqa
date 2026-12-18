// Lo que llega en un enlace lo escribió otra persona: nunca se vuelve HTML que corra.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const lee = (f: string) => readFileSync(new URL(`../${f}`, import.meta.url), 'utf8');

test('los rótulos del inspector se escapan: el nombre de una capa puede venir en un enlace', () => {
  assert.doesNotMatch(lee('src/scripts/botones/inspector.ts'), /\$\{[fn]\.label\}/);
});

test('ninguna página ejecuta eventos escritos en el HTML', () => {
  assert.match(lee('src/layouts/Base.astro'), /script-src-attr 'none'/);
  assert.match(lee('public/_headers'), /frame-ancestors 'none'.*script-src-attr 'none'/);
});
