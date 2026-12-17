// Una lámina tipo plano, pasada al editor como capas que se editan: cada parte (el marco, cada vista, el cajetín, la
// cuadrícula) es un dibujo de línea que se mueve y escala, y cada texto (títulos, cotas, notas, el rótulo) es una capa de
// texto con la letra «Rótulo técnico». Las capas de una parte van en un mismo grupo: se mueven juntas.
// Lo que se dibuja y lo que baja a Design Space sale de estas capas, ya no del código del plano. Las capas no fijan
// plumón: van con el de la lámina (uno solo para todo, el que se ve sobre esa cartulina), y se cambia de una vez.
import { newShape, newText, type Layer, type ShapeLayer, type TextLayer } from '../../botones/model';
import { escribirEn } from '../fuente';
import { caja, girar, paralela } from '../geometria';
import { FUENTES } from '../letras';
import { letraMinima } from '../revision';
import { trazosDeTexto, MAYUSCULA } from '../texto';
import { PLUMONES, type Punto, type Trazo } from '../tipos';
import type { Lamina, Plano, TextoLamina } from './kit';

/** Tope de un `d` por capa: un dibujo liviano deja liviano el enlace de compartir. Una parte con más va en varias capas del grupo. */
const TOPE = 7_500;
const LADO = { izquierda: 'left', derecha: 'right', centro: undefined } as const;

const n = (v: number) => Math.round(v * 100) / 100;
/** Un número corto para un `d`: un decimal, sin el cero de adelante («-.5»). */
const corto = (v: number) => String(Math.round(v * 10) / 10).replace(/^(-?)0\./, '$1.');
/** Un trazo en `d` corto: el primer punto absoluto y los demás relativos, a 0,1 mm (de sobra para la punta del plumón). */
function dCorto(t: Trazo): string {
  const q = t.map(([x, y]): Punto => [Math.round(x * 10) / 10, Math.round(y * 10) / 10]);
  const nums = q.slice(1).flatMap(([x, y], i) => [x - q[i][0], y - q[i][1]]).map(corto);
  const junta = (xs: string[]) => xs.reduce((a, b) => a + (a && !b.startsWith('-') ? ' ' : '') + b, '');
  return `M${junta([corto(q[0][0]), corto(q[0][1])])}l${junta(nums)}`;
}
const centro = (ts: Trazo[]): Punto => { const [x0, y0, x1, y1] = caja(ts); return [(x0 + x1) / 2, (y0 + y1) / 2]; };

/** Un texto del plano como capa: misma letra, mismo alto y en el mismo sitio (el centro de lo escrito cae donde caía). */
export function textoAlEditor(t: TextoLamina, [w, h]: readonly [number, number], tinta: string, minimo = 0): TextLayer {
  // más chica que lo que escribe la punta sin empastarse, sube a ese mínimo sin moverse del borde donde se alinea
  if (t.alto < minimo) t = { ...t, alto: minimo };
  const e = escribirEn(t.s, FUENTES.rotulo, t.p, { alto: t.alto, alinear: t.alinear, ancla: t.ancla, ancho: t.ancho, interlineado: 0.9, tracking: 0.04 });
  const capa: TextLayer = {
    ...newText(e.renglones.join('\n')), name: e.renglones.join(' ').slice(0, 40),
    font: 'plumon:rotulo', weight: 400, size: n(t.alto / MAYUSCULA), spacing: n(0.04 * t.alto), color: tinta,
    ...(LADO[t.alinear] ? { align: LADO[t.alinear] } : {}),
  };
  // dónde queda el ancla de la capa sin girar, y luego girada alrededor del punto del plano (como gira el plano)
  const [kx, ky] = centro(e.trazos), [lx, ly] = centro(trazosDeTexto(capa).trazos);
  const ancla: Punto = [kx - lx, ky - ly], [ax, ay] = t.giro ? girar([[ancla]], t.giro, t.p)[0][0] : ancla;
  return { ...capa, x: n(ax - w / 2), y: n(ay - h / 2), rot: t.giro };
}

/** Trazos a capas de dibujo de línea (una o varias si no caben en un `d`), en mm del área con el origen al centro. */
function dibujos(ts: Trazo[], [w, h]: readonly [number, number], base: Partial<ShapeLayer>): ShapeLayer[] {
  const tandas: Trazo[][] = [[]];
  let largo = 0;
  for (const t of ts) {
    const l = dCorto(t).length;
    if (largo + l > TOPE && tandas.at(-1)!.length) { tandas.push([]); largo = 0; }
    tandas.at(-1)!.push(t); largo += l;
  }
  return tandas.filter((x) => x.length).map((x, i, todas) => {
    const [x0, y0, x1, y1] = caja(x), bw = Math.max(0.2, x1 - x0), bh = Math.max(0.2, y1 - y0), cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
    const d = x.map((t) => dCorto(t.map(([px, py]): Punto => [px - cx, py - cy]))).join('');
    return {
      ...newShape('rect', bw), ...base, name: todas.length > 1 ? `${base.name} (${i + 1})` : base.name!,
      w: n(bw), h: n(bh), x: n(cx - w / 2), y: n(cy - h / 2), filled: false, stroke: 0.3,
      drawing: { d, box: [n(bw), n(bh)] },
    };
  });
}

/** Toda la lámina como capas: debajo la cuadrícula y el marco, encima las vistas, y los textos sobre su parte. */
export function laminaAlEditor(l: Lamina): Layer[] {
  const pen = PLUMONES[l.plumon], tinta = pen.tinta, medida = l.medida, capas: Layer[] = [], min = letraMinima(pen);
  const partes = l.partesParaEditor(), ids = new Set([...partes.map((p) => p.id), ...l.textos.map((t) => t.parte)]);
  const orden = [...partes].sort((a, b) => +(b.id === 'cuadricula') - +(a.id === 'cuadricula'));
  for (const p of orden) {
    const { grueso, fino, texto, cuadricula } = p.trazos;
    const ts = [...grueso, ...(l.doble ? grueso.map((t) => paralela(t, l.doble)) : []), ...fino, ...texto, ...cuadricula];
    capas.push(...dibujos(ts, medida, { name: p.nombre, op: 'dibujar', strokeColor: tinta, group: p.id }));
    capas.push(...l.textos.filter((t) => t.parte === p.id).map((t) => ({ ...textoAlEditor(t, medida, tinta, min), op: 'dibujar' as const, group: p.id })));
  }
  // textos de una parte sin línea propia (la leyenda de un cartel)
  for (const id of ids) if (!partes.some((p) => p.id === id))
    capas.push(...l.textos.filter((t) => t.parte === id).map((t) => ({ ...textoAlEditor(t, medida, tinta, min), op: 'dibujar' as const, group: id })));
  // cada capa con su nombre: lo que se repite (una cota «35» en dos vistas) lleva el de su parte, y si no, un número
  const vistos = new Map<string, number>();
  for (const c of capas) vistos.set(c.name, (vistos.get(c.name) ?? 0) + 1);
  const usados = new Set<string>();
  for (const c of capas) {
    let nombre = c.name;
    if (vistos.get(c.name)! > 1 && c.type === 'text' && c.group) nombre = `${c.name} · ${l.nombreDeParte(c.group)}`;
    for (let i = 2; usados.has(nombre); i++) nombre = `${c.name} (${i})`;
    usados.add((c.name = nombre));
  }
  // un grupo de una sola capa no es grupo
  const cuantos = new Map<string, number>();
  for (const c of capas) if (c.group) cuantos.set(c.group, (cuantos.get(c.group) ?? 0) + 1);
  for (const c of capas) if (c.group && cuantos.get(c.group)! < 2) delete c.group;
  return capas;
}

/** El color de la cartulina con que se pensó cada plano (uno del catálogo de la lámina). */
export const papelDe = (p: Plano) => (p.papel === 'marino' ? '#1c2b47' : '#1d4f91');
/** La medida de la lámina en el catálogo: «a4h», «a5v»… */
export const medidaDePlano = (p: Plano) => `${p.hoja.toLowerCase()}${p.orientacion}`;

/** Las capas de un plano tal como viene (con su rótulo de ejemplo). */
export function planoAlEditor(p: Plano): Layer[] {
  const { lamina } = p.armar(p.rotulo);
  if (!lamina) throw new Error(`El plano «${p.id}» no devuelve su lámina`);
  return laminaAlEditor(lamina);
}
