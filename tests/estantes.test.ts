// El catálogo: cada plantilla está en un estante, las fechas van primero y lo que la gente escribe encuentra algo.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import '../tools/engine-node';
import { dichoDe, placeOf, search, shelvesOf, themesOf, type Dicho } from '../src/lib/botones/estantes';
import { fromTemplate, isAreaTemplate } from '../src/lib/botones/templates/engine';
import { homeOf } from '../src/lib/proyectos/proyecto';
import { loadRemembered } from '../tools/load-templates';

const all = await loadRemembered(), buttons = all.filter((t) => !isAreaTemplate(t));
const dichos = new Map<string, Dicho>(all.map((t) => [t.id, dichoDe(fromTemplate(t, homeOf(t)).layers)]));

test('cada plantilla está en su estante, y ningún estante queda en «Más»', () => {
  const themes = themesOf(all, new Date(2026, 11, 16));
  const seen = new Set(themes.flatMap((x) => x.shelves.flatMap((s) => s.list.map((t) => t.id))));
  assert.equal(seen.size, all.length);
  assert.deepEqual(themes.find((x) => x.name === 'Más')?.shelves.map((s) => s.name) ?? [], []);
});

test('primero lo que se viene: en diciembre Navidad, en octubre Halloween y la Canción Criolla', () => {
  const first = (d: Date) => themesOf(all, d)[0].shelves.slice(0, 2).map((s) => s.name);
  assert.deepEqual(first(new Date(2026, 11, 16)), ['Navidad', 'Año Nuevo']);
  assert.deepEqual(first(new Date(2026, 9, 10)).sort(), ['Canción Criolla', 'Halloween']);
});

test('lo que la gente escribe encuentra algo', () => {
  for (const q of ['fútbol', 'novio', 'gato', 'perros', 'niña', 'trabajo', 'bebé', 'amigas', 'chamba', 'ruta', 'machu picchu']) {
    assert.ok(search(all, q, dichos).length >= 2, `${q}: ${search(all, q, dichos).length}`);
  }
  assert.ok(['qr', 'abuela', 'aniversario'].every((q) => search(all, q, dichos).length > 0));
  assert.deepEqual(search(all, 'zzzz', dichos), []);
});

test('con tilde, «papá» trae primero a papá y no a la papa', () => {
  const top = search(buttons, 'papá', dichos).slice(0, 4).map((t) => t.name);
  assert.ok(top.every((n) => /papá/i.test(n)), top.join(' · '));
});

test('los lugares se agrupan por ciudad', () => {
  const places = all.filter((t) => shelvesOf(t).includes('Lugares del Perú') && !isAreaTemplate(t));
  const cities = new Set(places.map(placeOf));
  assert.ok(cities.size >= 20 && cities.size < 40, String(cities.size));
});
