// Palabras que se dibujan solas: se escriben como un texto, caben siempre y viajan con el diseño.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { newDesign, type Design, type ShapeLayer } from '../src/lib/botones/model';
import { packCopy, readCopy } from '../src/lib/botones/respaldo';
import { decodeDesigns, encodeDesigns } from '../src/lib/botones/share';
import { fromTemplate } from '../src/lib/botones/templates/engine';
import { letra } from '../src/lib/botones/templates/kit';
import { avisosDe, escritos, esLetra, ponEscrito, refrescar, type CapaLetra } from '../src/lib/botones/vivos';
import { inicialesDe } from '../src/lib/botones/vivos/letras/cruz';
import { ESTILOS } from '../src/lib/botones/vivos/letras';
import { linkPieces, spread } from '../src/lib/proyectos/maestro';
import { homeOf, openPiece } from '../src/lib/proyectos/proyecto';
import { loadRemembered } from '../tools/load-templates';
import '../tools/engine-node';

const TODO = 'ABCDEFGHIJKLMNÑOPQRSTUVWXYZabcdefghijklmnñopqrstuvwxyzÁÉÍÓÚÜáéíóúü0123456789&+.';
const all = await loadRemembered();
const vivas = all.filter((t) => fromTemplate(t, homeOf(t)).layers.some(esLetra));
const escribe = (d: Design, rotulo: string, text: string) => { const e = escritos(d).find((x) => x.rotulo === rotulo); assert.ok(e, rotulo); ponEscrito(d, e.capa, text); return refrescar(d); };
/** Por dónde pasa el trazo: órdenes m, l, h, v, z y el final de cada arco (a), absolutas o relativas. */
function extremos(d: string) {
  let x = 0, y = 0, ix = 0, iy = 0; const b = [Infinity, Infinity, -Infinity, -Infinity];
  for (const [, c, rest] of d.matchAll(/([a-zA-Z])([^a-zA-Z]*)/g)) {
    const L = c.toLowerCase(), rel = c === L, todo = (rest.match(/-?(?:\d+\.?\d*|\.\d+)/g) ?? []).map(Number), v = L === 'a' ? todo.slice(5) : todo;
    assert.ok('mlhvza'.includes(L), `orden ${c}`);
    if (L === 'z') { [x, y] = [ix, iy]; continue; }
    for (let i = 0; i < v.length; i += L === 'h' || L === 'v' ? 1 : 2) {
      if (L === 'h') x = rel ? x + v[i] : v[i]; else if (L === 'v') y = rel ? y + v[i] : v[i]; else { x = rel ? x + v[i] : v[i]; y = rel ? y + v[i + 1] : v[i + 1]; }
      if (L === 'm' && !i) [ix, iy] = [x, y];
      b[0] = Math.min(b[0], x); b[1] = Math.min(b[1], y); b[2] = Math.max(b[2], x); b[3] = Math.max(b[3], y);
    }
  }
  return b;
}

test('cada estilo tiene todo el abecedario, con tildes, números, «&», «+» y punto', () => {
  for (const [id, e] of Object.entries(ESTILOS)) for (const c of TODO) {
    // las iniciales son letras: un número no abrevia un nombre
    if (id === 'cruz-iniciales' && /[0-9]/.test(c)) continue;
    assert.ok(e.sabe(c), `${id}: ${c}`);
  }
});

test('ninguna palabra se sale de su sitio ni pesa más de 8000 por capa', () => {
  const palabras = ['Sí', 'Yas', 'W & M', 'MW', 'Ñ y Ó', 'Maximiliano', 'WWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWW', 'MMMMMM MMMMMM MMMMMM MMMMMM', TODO.slice(0, 60), '12.06.2027', 'Güicho Muñoz', ''];
  for (const t of vivas) for (const p of palabras) {
    const d = fromTemplate(t, homeOf(t));
    for (const e of escritos(d)) if (e.capa.type !== 'text') ponEscrito(d, e.capa, p);
    refrescar(d);
    for (const l of d.layers.filter(esLetra)) {
      const { d: path, box: [w, h] } = l.drawing!, [x0, y0, x1, y1] = extremos(path), m = 0.5;
      assert.ok(path.length < 8000, `${t.id} «${p}» ${l.name}: ${path.length}`);
      assert.ok(x0 >= -w / 2 - m && x1 <= w / 2 + m && y0 >= -h / 2 - m && y1 <= h / 2 + m, `${t.id} «${p}» ${l.name}: ${[x0, y0, x1, y1]} en ${w} × ${h}`);
    }
  }
});

test('iniciales: se entienden como se escriban', () => {
  const de = (s: string) => { const { letras, nexo = '' } = inicialesDe(s); return letras.join(nexo || ' '); };
  assert.equal(de('E + Y'), 'E+Y'); assert.equal(de('e&y'), 'E&Y'); assert.equal(de('EY'), 'E Y'); assert.equal(de('Eduardo y Yas'), 'E Y');
  assert.equal(de('E y Y'), 'E Y'); assert.equal(de('Ana Ruiz y Luis Soto'), 'A L'); assert.equal(de('Ñusta'), 'Ñ'); assert.equal(de('óscar + maría'), 'Ó+M'); assert.equal(de('  '), '');
});

const pieza = () => ({ ...newDesign('round'), layers: letra('cruz-iniciales', 'E + Y', { rotulo: 'Iniciales', caja: [43, 24], paso: 1 }, [['abajo', { name: 'Abajo', stroke: 0.5 }], ['encima', { name: 'Encima', stroke: 0.5 }]]) }) as Design;

test('una palabra, varias capas: se escribe una vez y el hilo se achica y vuelve', () => {
  const d = refrescar(pieza()), [a, b] = d.layers as CapaLetra[];
  assert.equal(escritos(d).length, 1); assert.equal(a.group, b.group);
  const was = [a.drawing!.d, b.drawing!.d];
  escribe(d, 'Iniciales', 'W & M');
  assert.notEqual(a.drawing!.d, was[0]); assert.notEqual(b.drawing!.d, was[1]);
  assert.ok(a.stroke < 0.5 && a.stroke === b.stroke);
  escribe(d, 'Iniciales', 'E + Y');
  assert.deepEqual([a.drawing!.d, b.drawing!.d], was); assert.ok(Math.abs(a.stroke - 0.5) < 1e-3);
  const same = a.drawing; refrescar(d); assert.equal(a.drawing, same, 'sin cambios no se redibuja');
});

test('una letra sin dibujo se avisa una sola vez', () => {
  const d = escribe(pieza(), 'Iniciales', 'Ж + Y');
  assert.deepEqual(d.layers.flatMap((l) => avisosDe(d, l)).map((a) => a.que), ['letra']);
});

test('viaja por el enlace y en el respaldo; lo que no se conoce queda con su dibujo', async () => {
  const d = escribe(pieza(), 'Iniciales', 'Ana & Luis'), [again] = (await decodeDesigns(await encodeDesigns([d]))).designs;
  assert.deepEqual(again.layers.map((l) => (l as ShapeLayer).vivo), d.layers.map((l) => (l as ShapeLayer).vivo));
  assert.deepEqual((again.layers[0] as ShapeLayer).drawing, (d.layers[0] as ShapeLayer).drawing);
  const odd = structuredClone(d); (odd.layers[0] as CapaLetra).vivo.estilo = 'futuro';
  const shared = (await decodeDesigns(await encodeDesigns([odd]))).designs[0].layers[0] as ShapeLayer;
  assert.equal(shared.vivo, undefined); assert.equal(shared.drawing!.d, (d.layers[0] as ShapeLayer).drawing!.d);
  const back = (await readCopy(packCopy({ designs: [d], photos: new Map(), library: [], settings: {} }))).designs[0];
  assert.deepEqual((back.layers[0] as ShapeLayer).vivo, (d.layers[0] as ShapeLayer).vivo);
});

test('en un proyecto: la misma palabra cambia en todas; si cada pieza trae la suya, es propia', () => {
  const a = refrescar(pieza()), b = refrescar(pieza());
  linkPieces([a, b], 'set');
  const was = structuredClone(a); escribe(a, 'Iniciales', 'A + L'); spread(was, a, [b]); refrescar(b);
  assert.equal((b.layers[0] as CapaLetra).vivo.text, 'A + L');
  assert.equal((b.layers[0] as ShapeLayer).drawing!.d, (a.layers[0] as ShapeLayer).drawing!.d);
  const c = refrescar(pieza()), e = escribe(pieza(), 'Iniciales', 'Z'); linkPieces([c, e], 'pareja');
  assert.ok(c.layers.every((l) => l.own));
});

test('un proyecto la escribe por su rótulo', () => {
  const t = vivas.find((x) => x.id === 'amor-boda-boton-monograma-2')!, d = openPiece(t, { texts: { Iniciales: 'C y P', Fecha: '01.01.2030' } });
  assert.deepEqual(escritos(d).map((e) => [e.rotulo, e.text]), [['Iniciales', 'C y P'], ['Fecha', '01.01.2030']]);
  assert.notEqual((d.layers.find(esLetra) as ShapeLayer).drawing!.d, (fromTemplate(t, 'round').layers.find(esLetra) as ShapeLayer).drawing!.d);
});
