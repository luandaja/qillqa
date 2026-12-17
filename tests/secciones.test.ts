// La agenda de Proyectos: cada ocasión sin fecha tiene su tema, y una pieza puede estar de visita en otra ocasión sin repetirse.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import '../tools/engine-node';
import { OCCASIONS } from '../src/lib/proyectos/ocasiones';
import { OTHERS, SECTIONS, sectionsOf } from '../src/lib/proyectos/secciones';
import { nextOf } from '../src/lib/proyectos/fechas';
import { readdirSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import type { Project } from '../src/lib/proyectos/proyecto';
import { loadTemplates } from '../tools/load-templates';

const TEMPLATES = await loadTemplates();
const dir = join(import.meta.dirname, '../src/lib/proyectos/colecciones');
const PROJECTS: Project[] = (await Promise.all(readdirSync(dir).map(async (f) => ((await import(pathToFileURL(join(dir, f)).href)) as { default: Project[] }).default))).flat();

test('los temas nombran ocasiones que existen y sin fecha; Deportes y Comida van sueltas, Logros es grupo', () => {
  for (const s of SECTIONS) for (const o of s.occasions) {
    assert.ok(OCCASIONS.includes(o), o);
    assert.equal(nextOf(o, new Date(2026, 11, 17)), undefined, `${o} tiene fecha: va en el calendario`);
  }
  const got = sectionsOf([...OCCASIONS, 'Algo nuevo'].filter((o) => !nextOf(o, new Date())), (o) => o);
  assert.deepEqual(got.find((s) => s.name === 'Logros')?.items, ['Insignias y medallas', 'Números y récords']);
  assert.ok(got.find((s) => s.name === 'Comida')?.alone && got.find((s) => s.name === 'Deportes')?.alone);
  // lo que no tiene tema no se pierde
  assert.ok(got.find((s) => s.name === OTHERS)?.items.includes('Algo nuevo'));
});

test('`also`: otra ocasión de la lista, distinta de la suya, y con criterio', () => {
  for (const x of [...TEMPLATES, ...PROJECTS]) for (const o of x.also ?? []) {
    assert.ok(OCCASIONS.includes(o), `${x.id}: ${o}`);
    assert.notEqual(o, x.occasion, x.id);
  }
  // con criterio: pocas, y las de Logros que también son de Deportes
  const guests = [...TEMPLATES, ...PROJECTS].filter((x) => x.also?.length);
  assert.ok(guests.length > 0 && guests.length < 20, `${guests.length} piezas en más de una ocasión`);
});
