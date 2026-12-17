// Los santos del Corpus y las danzas de Paucartambo: dos colecciones que crecen con un dibujo por imagen o comparsa, y una
// pieza con tu foto para las que no están dibujadas. Todas encajan en fila y salen también como recursos.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import type { Design, Layer, TextLayer } from '../src/lib/botones/model';
import { fromTemplate } from '../src/lib/botones/templates/engine';
import { RECURSOS } from '../src/lib/botones/recursos';
import cusco from '../src/lib/proyectos/colecciones/cusco';
import { isSerie, nextPiece, placeOf, type SerieProject } from '../src/lib/proyectos/serie';
import { homeOf, openProject, type Project } from '../src/lib/proyectos/proyecto';
import { unionOf } from '../src/lib/proyectos/rotulo';
import { loadTemplates } from '../tools/load-templates';

const all = await loadTemplates();
const find = (id: string) => all.find((t) => t.id === id);
const get = (id: string) => (cusco as Project[]).find((p) => p.id === id) as SerieProject;
const COLECCIONES = [
  { p: get('cor-col-santos'), nombre: 'Santo', foto: 'cor-santo-foto', occasion: 'Corpus Christi', recurso: 'santo-' },
  { p: get('vir-col-danzas'), nombre: 'Danza', foto: 'vir-danza-foto', occasion: 'Virgen del Carmen', recurso: 'danza-' },
];
const open = (id: string) => { const t = find(id); assert.ok(t, id); return fromTemplate(t, homeOf(t)); };
const text = (d: Design, name: string) => (d.layers.find((l) => l.type === 'text' && l.name === name) as TextLayer | undefined)?.text;
/** Lo que encaja, sin ids: forma, color y sitio. */
const huella = (layers: Layer[]) => layers.map((l) => JSON.stringify({ ...l, id: undefined, link: undefined, group: undefined }));

test('quince dibujos y la pieza con foto en cada colección, todos en su ocasión', () => {
  for (const { p, foto, occasion } of COLECCIONES) {
    assert.ok(isSerie(p) && p.occasion === occasion, p.id);
    const dibujos = p.serie.molds.filter((m) => m.place);
    assert.equal(dibujos.length, 15, p.id);
    assert.deepEqual(p.serie.molds.filter((m) => !m.place).map((m) => m.template), [foto]);
    for (const m of p.serie.molds) assert.equal(find(m.template)?.occasion, occasion, m.template);
  }
  // las vírgenes van aparte en la lista de santos
  assert.deepEqual(get('cor-col-santos').serie.molds.filter((m) => m.special).map((m) => m.label), ['Virgen Natividad', 'Virgen de los Remedios', 'Virgen Purificada', 'Virgen de Belén', 'La Linda']);
});

test('el nombre del dibujo es el suyo y no se borra al sumar; lo que se pregunta solo lo tiene la pieza con foto', () => {
  for (const { p, nombre, foto } of COLECCIONES) {
    const asks = p.serie.ask.map((a) => a.layer);
    assert.ok(asks.length >= 2, p.id);
    for (const a of asks) assert.notEqual(text(open(foto), a), undefined, `${foto}: ${a}`);
    for (const m of p.serie.molds.filter((x) => x.place)) {
      const d = open(m.template);
      assert.equal(text(d, nombre), m.label, m.template);
      assert.ok(asks.every((a) => text(d, a) === undefined), `${m.template}: una pregunta le borraría el nombre`);
    }
  }
});

test('todas encajan: las mismas uniones y el nombre a la misma altura', () => {
  for (const { p, nombre, foto } of COLECCIONES) {
    const [primera, ...resto] = [...p.serie.molds.filter((m) => m.place).map((m) => open(m.template)), open(foto)];
    const union = huella(unionOf(primera.layers)), alto = (d: Design) => d.layers.find((l) => l.type === 'text' && (l.name === nombre || l.name === p.serie.ask[0].layer));
    assert.ok(union.length > 3, p.id);
    for (const d of resto) {
      assert.deepEqual(huella(unionOf(d.layers)), union, d.name);
      assert.deepEqual([alto(d)?.y, (alto(d) as TextLayer).size], [alto(primera)?.y, (alto(primera) as TextLayer).size], d.name);
    }
  }
});

test('«Otro santo» y «Otra danza»: un dibujo entra entero; la foto lleva lo escrito y cambia de tono', () => {
  for (const { p, nombre, foto } of COLECCIONES) {
    const list = openProject(p, find);
    assert.equal(list.length, p.pieces.length);
    const dibujo = p.serie.molds.find((m) => m.place && !list.some((d) => d.project?.mold === m.template))!;
    const d = nextPiece(list, p, find, dibujo.template);
    assert.equal(placeOf(p.serie, dibujo.template), dibujo);
    assert.equal(text(d, nombre), dibujo.label);
    assert.ok(d.name.endsWith(dibujo.label), d.name);
    const [a, b] = p.serie.ask, f1 = nextPiece([...list, d], p, find, foto, { [a.layer]: 'Uno', [b.layer]: 'Dato' });
    assert.deepEqual([text(f1, a.layer), text(f1, b.layer)], ['Uno', 'Dato']);
    const f2 = nextPiece([...list, d, f1], p, find, foto, { [a.layer]: 'Dos' });
    assert.notEqual(f2.project?.tone, f1.project?.tone);
    assert.notEqual(f2.bg.a, f1.bg.a, 'la otra foto sale en otro fondo');
  }
});

test('cada pieza cabe: capas, peso y trazos', () => {
  for (const { p } of COLECCIONES) for (const m of p.serie.molds) {
    const d = open(m.template), names = d.layers.map((l) => l.name), kb = JSON.stringify({ ...d, layers: d.layers.map((l) => ({ ...l, group: undefined })) }).length / 1024; // sin la marca de grupo, como en serie.test
    assert.ok(d.layers.length <= 60 && kb < 48, `${m.template}: ${d.layers.length} capas, ${kb.toFixed(1)} KB`);
    assert.equal(new Set(names).size, names.length, `${m.template}: capas con el mismo nombre`);
    for (const l of d.layers) if (l.type === 'shape' && l.drawing) assert.ok(l.drawing.d.length < 8000, `${m.template} «${l.name}»`);
  }
});

test('cada santo y cada danza está también en Recursos, en Fiestas', () => {
  for (const { p, recurso } of COLECCIONES) for (const m of p.serie.molds.filter((x) => x.place)) {
    const r = RECURSOS.find((x) => x.label === m.label && x.id.startsWith(`recurso-${recurso}`));
    assert.ok(r, `${m.label} no está en Recursos`);
    assert.equal(r.category, 'Fiestas');
  }
});
