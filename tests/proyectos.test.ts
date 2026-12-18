// Plantillas de productos y proyectos de fábrica: caben en todas sus medidas, pasan la revisión de corte y encajan entre sí.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { colorsOf } from '../src/lib/botones/recolor';
import { fitsIn, fitsOf, fromTemplate, isAreaTemplate, type AnyTemplate } from '../src/lib/botones/templates/engine';
import { fitted, techOf, type Design } from '../src/lib/botones/model';
import { PRODUCTS, VINYLS } from '../src/lib/productos/catalogo';
import { review } from '../src/lib/productos/revision';
import { areaIn, isSurface } from '../src/lib/productos/superficies';
import { OCCASIONS } from '../src/lib/proyectos/ocasiones';
import { homeOf, openPiece, openProject, type Project } from '../src/lib/proyectos/proyecto';
import { loadRemembered } from '../tools/load-templates';
import '../tools/engine-node';

const all = await loadRemembered();
const ours = await loadRemembered(['proyectos/plantillas/']);
const products = ours.filter(isAreaTemplate);
const dir = join(import.meta.dirname, '../src/lib/proyectos/colecciones');
const projects: Project[] = (await Promise.all(readdirSync(dir).map(async (f) => ((await import(pathToFileURL(join(dir, f)).href)) as { default: Project[] }).default))).flat();
const find = (id: string): AnyTemplate | undefined => all.find((t) => t.id === id);

/** Una plantilla sale con el hueco vacío, y la revisión pide la foto: aquí se revisa como queda al ponerla. */
const withPhotos = (d: Design): Design => ({ ...d, layers: d.layers.map((l) => (l.type === 'image' && !l.photo ? { ...l, photo: 'foto-de-prueba' } : l)) });
const issues = (d: Design) => review(withPhotos(d), fitted, () => 1);
const said = (d: Design) => issues(d).map((i) => i.text).join(' · ');

test('ids únicos, ocasiones de la lista y capas con nombre propio', () => {
  for (const list of [all, projects]) assert.equal(new Set(list.map((x) => x.id)).size, list.length);
  for (const t of ours) {
    assert.match(t.id, /^[a-z0-9-]+$/);
    assert.ok(OCCASIONS.includes(t.occasion as (typeof OCCASIONS)[number]), `${t.id}: ${t.occasion}`);
    for (const on of fitsOf(t)) {
      const names = fromTemplate(t, on).layers.map((l) => l.name);
      assert.equal(new Set(names).size, names.length, `${t.id}: nombres repetidos (${names})`);
    }
  }
});

test('una foto solo va donde se puede imprimir, y mientras falte la revisión la pide', () => {
  for (const t of products) {
    const d = fromTemplate(t, homeOf(t));
    if (!d.layers.some((l) => l.type === 'image' && !l.photo)) continue;
    assert.ok(['impreso', 'adhesivo'].includes(techOf(d)), t.id);
    assert.ok(review(d, fitted, () => 1).some((i) => i.level === 'stop' && i.text.includes('foto')), t.id);
  }
});

test('un nombre, un número o una fecha siempre se pueden cambiar: van como texto o como letra viva, nunca dibujados', () => {
  for (const t of all) for (const l of fromTemplate(t, homeOf(t)).layers) {
    if (l.type === 'shape' && l.drawing && !l.vivo) assert.doesNotMatch(l.name, /^(nombre(?! de la ciudad)|número|edad|fecha|año|inicial|monograma|apellido)/i, `${t.id}: «${l.name}» está dibujado`);
  }
});

test('los dibujos son livianos, para que el enlace de compartir también lo sea', () => {
  for (const t of ours) for (const l of fromTemplate(t, homeOf(t)).layers) {
    if (l.type === 'shape' && l.drawing) assert.ok(l.drawing.d.length < 8000, `${t.id} «${l.name}»: ${l.drawing.d.length}`);
  }
});

test('cada plantilla de producto usa un color del catálogo y vinilos que existen', () => {
  const vinyls = new Set<string>(Object.values(VINYLS));
  for (const t of products) {
    // un sticker se imprime: el borde y la tinta pueden ser de cualquier color
    if (t.product === 'sticker') { assert.match(t.base!, /^#[0-9a-f]{6}$/, t.id); continue; }
    assert.ok(PRODUCTS[t.product].colors.some(([hex]) => hex === t.base), `${t.id}: ${t.base}`);
    // impreso sale de cualquier color; lo que se corta, solo del rollo que existe
    // y lo que dibuja el plumón sale de la tinta del plumón, no de un rollo
    if (t.tech === 'impreso' || t.tech === 'plumon') continue;
    // en una carta calada lo que se ve por el calado es el inserto: una cartulina del catálogo
    const calada = t.product === 'carta' && (t.tech ?? 'calado') === 'calado', cards = new Set(PRODUCTS.carta.colors.map(([hex]) => hex));
    for (const c of colorsOf(fromTemplate(t, homeOf(t)))) assert.ok(calada ? cards.has(c) : vinyls.has(c), `${t.id}: ${c} no es ${calada ? 'una cartulina' : 'un vinil'}`);
  }
});

test('cada plantilla de producto se arma en todas sus medidas y pasa la revisión', () => {
  for (const t of products) {
    const home = areaIn(t.product, t.size, t.zone);
    assert.ok(fitsOf(t).includes(home), t.id);
    assert.equal(said(fromTemplate(t, home)), '', `${t.id} en ${home}`);
    for (const on of fitsOf(t)) {
      const d = fromTemplate(t, on);
      assert.ok(d.layers.length > 0 && d.layers.every((l) => Number.isFinite(l.x) && Number.isFinite(l.y)), `${t.id} en ${on}`);
      assert.deepEqual(issues(d).filter((i) => i.level === 'stop'), [], `${t.id} en ${on}`);
    }
  }
});

test('cada pieza de un proyecto existe, va en una medida válida y cambia textos y colores que la plantilla tiene', () => {
  for (const p of projects) {
    assert.ok(OCCASIONS.includes(p.occasion) && p.pieces.length > 1, p.id);
    for (const piece of p.pieces) {
      const t = find(piece.template), at = `${p.id} → ${piece.template}`;
      assert.ok(t, at);
      const on = piece.on ?? homeOf(t);
      assert.ok(isSurface(on) && fitsIn(t, on), `${at}: ${on}`);
      const d = openPiece(t, { on, via: piece.via, ajustes: piece.ajustes }), colors = colorsOf(d); // con sus opciones, antes de cambiarle nada
      for (const name of Object.keys(piece.texts ?? {})) assert.ok(d.layers.some((l) => l.type === 'text' && l.name === name), `${at}: no hay texto «${name}»`);
      for (const c of Object.keys(piece.colors ?? {})) assert.ok(colors.includes(c), `${at}: no usa ${c}`);
      assert.deepEqual(issues(openPiece(t, piece)).filter((i) => i.level === 'stop'), [], at);
    }
    assert.equal(openProject(p, find).length, p.pieces.length, p.id);
  }
});
