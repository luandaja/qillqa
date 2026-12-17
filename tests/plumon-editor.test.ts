// El plumón en el editor: cada capa se corta o se dibuja, la letra de un trazo, la lámina y los planos pasados a capas.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { newDesign, newShape, newText, type Design, type Layer, type TextLayer } from '../src/lib/botones/model';
import { decodeDesigns, encodeDesigns, shareText } from '../src/lib/botones/share';
import { admiteDibujo, opDe, plumonDe } from '../src/lib/plumon/capa';
import { operacionesDe, type Contorno } from '../src/lib/plumon/diseno';
import { laminaSvg } from '../src/lib/plumon/lamina';
import { avisosPlumon, juntarChicas } from '../src/lib/plumon/revision';
import { trazosDeTexto } from '../src/lib/plumon/texto';
import { escribirEn } from '../src/lib/plumon/fuente';
import { caja } from '../src/lib/plumon/geometria';
import { FUENTES } from '../src/lib/plumon/letras';
import { PLANOS } from '../src/lib/plumon/planos/index';
import { laminaAlEditor, planoAlEditor, textoAlEditor } from '../src/lib/plumon/planos/editor';
import { areaIn, extent, shapeOf } from '../src/lib/productos/superficies';
import { PRODUCTS } from '../src/lib/productos/catalogo';

const lamina = (size = 'a5h', base = '#1d4f91'): Design => ({ ...newDesign(areaIn('lamina', size, 'hoja')), base });
const cuadrado: Contorno = () => [[[0, 0], [10, 0], [10, 10], [0, 10]]];
const unTrazo = (t: string, o: Partial<TextLayer> = {}): TextLayer => ({ ...newText(t), font: 'plumon:rotulo', size: 8, ...o });

test('diseños de antes, sin `op`: cada producto hace lo de siempre', () => {
  const t = newText('Hola');
  assert.equal(opDe(newDesign(areaIn('carta', 'r20', 'frente')), t), 'cortar', 'el frente de la carta se corta');
  assert.equal(opDe(newDesign(areaIn('carta', 'r20', 'interior')), t), 'dibujar', 'el interior lo dibuja el plumón');
  assert.equal(opDe(lamina(), t), 'dibujar', 'la lámina se dibuja');
  // en lo impreso o en vinil no hay plumón: aunque la capa diga «dibujar», se corta como siempre
  for (const p of Object.values(PRODUCTS).filter((x) => !x.techs.includes('calado') && !x.techs.includes('plumon'))) {
    const d = newDesign(areaIn(p.id));
    assert.equal(admiteDibujo(d), false, p.id);
    assert.equal(opDe(d, { op: 'dibujar' }), 'cortar', p.id);
  }
});

test('el plumón de siempre se ve sobre la cartulina: blanco sobre oscuro, negro sobre claro', () => {
  assert.equal(plumonDe(lamina('a5h', '#1d4f91'), {}).id, 'gel-blanco');
  assert.equal(plumonDe(lamina('a5h', '#f4f2ec'), {}).id, 'fino-04');
  assert.equal(plumonDe(lamina(), { plumon: 'metalico-oro' }).id, 'metalico-oro');
});

test('exportar por operación: lo que se corta pide contorno, lo que se dibuja va por plumón en su capa', () => {
  const d = lamina();
  d.layers = [
    unTrazo('PIERO', { y: -20 }),
    { ...newShape('heart', 20), plumon: 'metalico-oro' } as Layer,
    { ...newShape('star', 15), op: 'cortar', x: 30 } as Layer,
    { ...newText('Kenneth'), font: 'Pacifico', y: 25 },
  ];
  let pedidos = 0;
  const o = operacionesDe(d, (x) => { pedidos++; return cuadrado(x); });
  assert.equal(pedidos, 2, 'uno por lo que se corta y uno por la letra hueca');
  assert.equal(o.cortar.length, 1);
  assert.deepEqual(o.dibujar.map((g) => g.plumon).sort(), ['gel-blanco', 'metalico-oro']);
  const svg = laminaSvg(d, o, { conCorte: true });
  assert.match(svg, /<g id="hoja" data-pieza="hoja">/);
  assert.match(svg, /id="hoja-cortar"[^>]*data-operacion="cortar"/);
  assert.match(svg, /id="hoja-dibujar-gel-blanco"[^>]*data-operacion="dibujar"[^>]*data-plumon="gel-blanco"|id="hoja-dibujar-gel-blanco"[^>]*data-plumon="gel-blanco"[^>]*data-operacion="dibujar"/);
  assert.match(svg, /id="hoja-dibujar-metalico-oro"/);
  assert.doesNotMatch(svg, /fill="none"/, 'Design Space separa por relleno: todo lleva color');
  // la hoja cortada es el borde de la lámina
  const [w, h] = extent(shapeOf(d.shape));
  assert.ok(svg.includes(`${w}`) && svg.includes(`${h}`));
});

test('una capa escondida no baja; una lámina vacía no tiene capas', () => {
  const d = lamina();
  d.layers = [{ ...unTrazo('Oculto'), hidden: true }];
  const o = operacionesDe(d, cuadrado);
  assert.deepEqual(o, { cortar: [], dibujar: [] });
});

test('la letra de un trazo: centrada donde está la capa, alineada a su borde, se achica al ancho y avisa lo que falta', () => {
  const c = trazosDeTexto(unTrazo('AMARU'));
  const [x0, , x1] = caja(c.trazos);
  assert.ok(Math.abs((x0 + x1) / 2) < 0.6, 'centrada');
  const izq = trazosDeTexto(unTrazo('AMARU', { align: 'left' }));
  assert.ok(caja(izq.trazos)[0] >= -0.01 && caja(izq.trazos)[0] < 1, 'empieza en x');
  const ancho = trazosDeTexto(unTrazo('XIMENA Y KENNETH', { maxW: 20 }));
  assert.ok(caja(ancho.trazos)[2] - caja(ancho.trazos)[0] <= 20.5, 'cabe en su ancho');
  assert.deepEqual(trazosDeTexto(unTrazo('A☃')).faltan, ['☃']);
  const curva = trazosDeTexto(unTrazo('PIERO', { curve: 60 }));
  const [, y0, , y1] = caja(curva.trazos), [, Y0, , Y1] = caja(c.trazos);
  assert.ok(y1 - y0 > (Y1 - Y0) * 1.2, 'en curva las letras suben y bajan por el arco');
});

test('avisos del plumón: letra chica, letra hueca y tinta que no se ve; muchas chicas en un aviso', () => {
  const d = lamina('a5h', '#f4f2ec');
  const chica = avisosPlumon(d, unTrazo('FECHA', { size: 2 }));
  assert.ok(chica.some((a) => a.chica), 'chica');
  assert.ok(avisosPlumon(d, { ...newText('Hola'), font: 'Pacifico', size: 20 }).some((a) => /letra hueca/.test(a.text)));
  assert.ok(avisosPlumon(d, { ...unTrazo('HOLA'), plumon: 'gel-blanco' }).some((a) => /casi no se ve/.test(a.text)));
  const muchas = juntarChicas(['A', 'B', 'C', 'D'].flatMap((s, i) => avisosPlumon(d, unTrazo(s, { size: 1 + i * 0.2 })).map((a) => ({ ...a, layer: s }))));
  assert.equal(muchas.length, 1);
  assert.match(muchas[0].text, /^4 textos/);
  assert.equal(muchas[0].layer, 'A', 'lleva a la más chica');
});

test('compartir guarda la operación y el plumón de cada capa; lo que no existe se descarta', async () => {
  const d = lamina();
  d.layers = [{ ...unTrazo('PIERO'), op: 'dibujar', plumon: 'metalico-plata' }, { ...newShape('heart'), op: 'cortar' } as Layer, { ...newShape('star'), op: 'raro', plumon: 'tiza' } as unknown as Layer];
  const { designs } = await decodeDesigns(shareText(await encodeDesigns([d])));
  const [a, b, c] = designs[0].layers;
  assert.equal(a.op, 'dibujar');
  assert.equal(a.plumon, 'metalico-plata');
  assert.equal((a as TextLayer).font, 'plumon:rotulo');
  assert.equal(b.op, 'cortar');
  assert.equal(c.op, undefined);
  assert.equal(c.plumon, undefined);
});

test('cada plano se abre en capas que se editan: dibujos por parte, textos en «Rótulo técnico», grupos válidos', () => {
  for (const p of PLANOS) {
    const capas = planoAlEditor(p);
    const textos = capas.filter((l): l is TextLayer => l.type === 'text'), dibujos = capas.filter((l) => l.type === 'shape');
    assert.ok(textos.length > 10 && dibujos.length >= 3, p.id);
    assert.ok(capas.every((l) => l.op === 'dibujar' && !l.plumon), `${p.id}: todo se dibuja, con el plumón de la lámina (uno solo)`);
    assert.ok(textos.every((t) => t.font === 'plumon:rotulo' && trazosDeTexto(t).faltan.length === 0), `${p.id}: la letra tiene todo`);
    assert.ok(textos.some((t) => t.text.includes(p.rotulo.dibujo.toLocaleUpperCase('es'))), `${p.id}: el rótulo (quién dibujó) se edita`);
    assert.ok(textos.some((t) => t.text.includes(p.rotulo.fecha)), `${p.id}: la fecha se edita`);
    for (const l of capas) {
      if (l.group) assert.match(l.group, /^[\w-]{1,40}$/, p.id);
      if (l.type === 'shape') assert.ok(l.drawing!.d.length <= 60_000 && !l.filled, `${p.id}: ${l.name}`);
    }
    // un grupo tiene al menos dos capas; la vista se mueve con sus cotas
    const grupos = Map.groupBy(capas.filter((l) => l.group), (l) => l.group!);
    assert.ok([...grupos.values()].every((g) => g.length > 1), p.id);
  }
});

test('un texto del plano cae donde estaba, también girado', () => {
  const medida: [number, number] = [210, 148];
  for (const giro of [0, 90, -90]) for (const alinear of ['izquierda', 'centro', 'derecha'] as const) {
    const t = { s: 'COTA 12,5', p: [80, 60] as [number, number], alto: 3, alinear, ancla: 'base' as const, giro, parte: 'vista-1' };
    const capa = textoAlEditor(t, medida, '#ffffff');
    const e = escribirEn(t.s, FUENTES.rotulo, t.p, { alto: 3, alinear, ancla: 'base', interlineado: 0.9, tracking: 0.04 });
    // el centro del texto del plano, girado alrededor de su punto
    const [a, b, c, d] = caja(e.trazos), r = (giro * Math.PI) / 180;
    const [mx, my] = [(a + c) / 2 - t.p[0], (b + d) / 2 - t.p[1]];
    const esperado = [t.p[0] + mx * Math.cos(r) - my * Math.sin(r), t.p[1] + mx * Math.sin(r) + my * Math.cos(r)];
    const [p, q, s, u] = caja(trazosDeTexto(capa).trazos), cr = (capa.rot * Math.PI) / 180, [lx, ly] = [(p + s) / 2, (q + u) / 2];
    const visto = [medida[0] / 2 + capa.x + lx * Math.cos(cr) - ly * Math.sin(cr), medida[1] / 2 + capa.y + lx * Math.sin(cr) + ly * Math.cos(cr)];
    assert.ok(Math.hypot(visto[0] - esperado[0], visto[1] - esperado[1]) < 0.3, `${giro} ${alinear}: ${visto} ≠ ${esperado}`);
  }
});

test('la lámina de un plano, abierta en el editor, baja a Design Space con lo mismo que el plano', () => {
  const p = PLANOS.find((x) => x.id === 'cohete')!;
  const { lamina: l, capas: original } = p.armar(p.rotulo);
  const d = { ...lamina('a4v'), layers: laminaAlEditor(l!) };
  const o = operacionesDe(d, () => assert.fail('nada se corta ni se calca: todo tiene su trazo'));
  assert.equal(o.cortar.length, 0);
  assert.deepEqual(o.dibujar.map((g) => g.plumon), [l!.plumon]);
  // las mismas cajas: lo que se dibuja ocupa la hoja como el plano
  const todo = original.flatMap((c) => c.trazos), [a, b, c, e] = caja(todo), [A, B, C, E] = caja(o.dibujar[0].trazos);
  for (const [x, y] of [[a, A], [b, B], [c, C], [e, E]]) assert.ok(Math.abs(x - y) < 1, `${x} ≈ ${y}`);
});
