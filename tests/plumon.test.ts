// Dibujo con plumón: letras de un solo trazo, SVG por capas para Design Space y láminas tipo plano.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { escribir, sabe } from '../src/lib/plumon/fuente';
import { FUENTES } from '../src/lib/plumon/letras';
import { trazosDe, caja } from '../src/lib/plumon/geometria';
import { dDe, svgDesignSpace } from '../src/lib/plumon/svg';
import { armarDedicatoria } from '../src/lib/plumon/dedicatoria';
import { PLANOS } from '../src/lib/plumon/planos';
import { AREA_TAPETE, type Trazo } from '../src/lib/plumon/tipos';

const ABC = 'ABCDEFGHIJKLMNÑOPQRSTUVWXYZÁÉÍÓÚÜ0123456789.,:;-/()¡!¿?';

test('las dos fuentes tienen el abecedario con tildes, ñ y signos de abrir', () => {
  for (const f of Object.values(FUENTES)) for (const c of ABC + ABC.toLowerCase()) assert.ok(sabe(f, c), `${f.id}: ${c}`);
});

test('un texto sale en trazos abiertos, a la altura pedida y sin letras que falten', () => {
  const e = escribir('Para Kenneth, ¡feliz año!', FUENTES['hershey-script'], { alto: 6 });
  assert.deepEqual(e.faltan, []);
  assert.ok(e.trazos.length > 10);
  // una «l» de un solo trazo es una línea, no un contorno: empieza y termina en puntos distintos
  const l = escribir('l', FUENTES['hershey-script'], { alto: 10 }).trazos;
  assert.equal(l.length, 1);
  assert.ok(Math.hypot(l[0][0][0] - l[0].at(-1)![0], l[0][0][1] - l[0].at(-1)![1]) > 2);
  // la H del rótulo mide justo lo pedido
  const [, y0, , y1] = caja(escribir('H', FUENTES.rotulo, { alto: 5 }).trazos);
  assert.ok(Math.abs(y1 - y0 - 5) < 0.01);
});

test('el rótulo escribe en mayúsculas, menos las unidades', () => {
  const a = escribir('12,5 m', FUENTES.rotulo, { alto: 5 }), b = escribir('12,5 M', FUENTES.rotulo, { alto: 5 });
  assert.notDeepEqual(a.trazos, b.trazos);
  assert.deepEqual(escribir('amaru', FUENTES.rotulo, { alto: 5 }).trazos, escribir('AMARU', FUENTES.rotulo, { alto: 5 }).trazos);
});

test('un renglón largo pasa al siguiente si hay ancho', () => {
  const e = escribir('que este año te encuentre caminando sin apuro', FUENTES['hershey-script'], { alto: 5, ancho: 60 });
  assert.ok(e.renglones.length > 1);
  assert.ok(e.ancho <= 60.01);
});

test('un trazo abierto se escribe de ida y vuelta: al cerrarlo no aparece una raya nueva', () => {
  const t: Trazo = [[0, 0], [10, 0], [10, 5]];
  const d = dDe(t);
  assert.match(d, /Z$/);
  const [ida] = trazosDe(d);
  assert.deepEqual(ida, [[0, 0], [10, 0], [10, 5], [10, 0], [0, 0]]);
  assert.equal(dDe(t, 'abierto'), 'M0 0L10 0L10 5');
  // uno cerrado queda cerrado, sin repetir
  assert.equal(dDe([[0, 0], [5, 0], [5, 5], [0, 0]]), 'M0 0L5 0L5 5Z');
});

test('el SVG para Design Space: mm, una capa por operación, colores distintos y el corte debajo', () => {
  const a = armarDedicatoria({ ancho: 210, alto: 148, doblez: 'vertical' }, { texto: 'Para Ximena', firma: 'Piero' });
  const svg = svgDesignSpace(a.capas, a.medida, { titulo: 'prueba', pieza: 'tarjeta' });
  assert.match(svg, /<g id="tarjeta" data-pieza="tarjeta">/);
  assert.match(svg, /width="210mm" height="148mm" viewBox="0 0 210 148"/);
  const ids = [...svg.matchAll(/<g id="([^"]+)" data-operacion="(\w+)"/g)].map((m) => [m[1], m[2]]);
  assert.deepEqual(ids, [['tarjeta-cortar', 'cortar'], ['tarjeta-dibujar', 'dibujar'], ['tarjeta-marcar', 'marcar']]);
  const fills = [...svg.matchAll(/<path [^>]*fill="(#[0-9a-f]{6})/g)].map((m) => m[1]);
  assert.equal(new Set(fills).size, fills.length);
});

test('la dedicatoria cabe en la cara de adentro y se achica si es larga', () => {
  const t = { ancho: 210, alto: 148, doblez: 'vertical' as const };
  const corta = armarDedicatoria(t, { texto: 'Gracias, Amaru' });
  const larga = armarDedicatoria(t, { texto: Array(14).fill('que este año te encuentre caminando sin apuro').join('\n') });
  for (const a of [corta, larga]) {
    const [x0, y0, x1, y1] = caja(a.capas[0].trazos), [cx, cy, cw, ch] = a.cara;
    assert.ok(x0 >= cx && y0 >= cy && x1 <= cx + cw && y1 <= cy + ch, `${[x0, y0, x1, y1]} en ${a.cara}`);
  }
  assert.ok(caja(larga.capas[0].trazos)[3] - caja(larga.capas[0].trazos)[1] < 128);
});

test('cada lámina queda dentro de su hoja y de los 292 mm que dibuja la Maker, y el cajetín se cambia', () => {
  assert.ok(PLANOS.length >= 4, `${PLANOS.length} láminas`);
  for (const p of PLANOS) {
    const { capas, medida: [W, H] } = p.armar();
    const ts = capas.flatMap((c) => c.trazos);
    assert.ok(ts.every((t) => t.every(([x, y]) => Number.isFinite(x) && Number.isFinite(y))), `${p.id}: NaN`);
    const [x0, y0, x1, y1] = caja(ts);
    assert.ok(x0 >= 0 && y0 >= 0 && x1 <= W && y1 <= H, `${p.id}: ${[x0, y0, x1, y1]} fuera de ${W} × ${H}`);
    assert.ok(x1 - x0 <= AREA_TAPETE && y1 - y0 <= AREA_TAPETE, `${p.id}: ${x1 - x0} × ${y1 - y0}`);
    const svg = svgDesignSpace(capas, [W, H], { titulo: p.nombre });
    assert.ok((svg.match(/<path /g) ?? []).length < 5000);
    const otra = p.armar({ dibujo: 'Marcela' }).capas.find((c) => c.nombre === 'dibujar-letras')!.trazos;
    assert.notDeepEqual(otra, capas.find((c) => c.nombre === 'dibujar-letras')!.trazos, `${p.id}: el nombre no cambia`);
  }
});

test('lámina de cartel: sin cuadrícula ni zonas, y el título se cambia como el nombre', () => {
  const p = PLANOS.find((q) => q.id === 'camara-compacta')!;
  const { capas } = p.armar();
  assert.equal(capas.find((c) => c.nombre === 'dibujar-cuadricula')!.trazos.length, 0);
  const letras = (c: typeof capas) => c.find((x) => x.nombre === 'dibujar-letras')!.trazos;
  assert.notDeepEqual(letras(p.armar({ titulo: 'LA CÁMARA DE PIERO' }).capas), letras(capas));
});
