// «Lo que necesitas»: de las piezas de un proyecto a la lista de materiales, con cantidades. Cálculo puro, sin interfaz.
// Se compra un rectángulo de vinil, no el área pintada: cada color ocupa la caja de lo que se corta, más el margen.
import { A4, pack } from '../botones/plancha';
import { perCricut, perSheet } from '../botones/sheet';
import type { ShapeId } from '../botones/config';
import { techOf, type Design } from '../botones/model';
import type { ProductId, TechId } from './catalogo';
import { areaOf, isButton, shapeOf } from './superficies';

export type Box = readonly [w: number, h: number];
/** Una pieza ya medida: por color, la caja de lo que se corta (mm); `art` es la caja de todo el diseño. */
export interface Measured { readonly design: Design; readonly inks: readonly { name: string; box: Box }[]; readonly art: Box }

export interface Line { readonly key: string; readonly text: string; /** Cómo va en el mensaje, fuera de su grupo. */ readonly full?: string }
export interface Group { readonly title: string; readonly lines: Line[]; readonly note?: string }
export interface Needs { readonly buy: Group[]; readonly tools: string[] }

/** Anchos en que se vende el vinil: `use` es lo que se aprovecha y `long`, lo más largo que entra al tapete en el otro sentido (mm). */
export const ROLLS = {
  30: { label: '30 cm', use: 292, long: 597 },
  50: { label: '50 cm', use: 480, long: 292 },
  60: { label: '60 cm', use: 597, long: 292 },
} as const;
export type Roll = keyof typeof ROLLS;

const GAP = 10, EDGE = 10, SPARE = 1.1, STEP = 50;

/** Largo de rollo (mm) para un montón de cajas, puestas en filas de la más alta a la más baja. */
function rows(boxes: readonly Box[], use: number): number {
  const open: { left: number; tall: number }[] = [];
  for (const [w, h] of [...boxes].sort((a, b) => b[1] - a[1])) {
    const row = open.find((r) => r.left >= w);
    if (row) row.left -= w + GAP;
    else open.push({ left: use - w - GAP, tall: h });
  }
  return open.reduce((s, r) => s + r.tall + GAP, 0) - GAP + 2 * EDGE;
}
/** El largo que conviene comprar, en cm (múltiplos de 5). `split`: alguna pieza no entra en el tapete ni girada. */
export function rollLength(boxes: readonly Box[], roll: Roll): { cm: number; split: boolean } {
  const { use, long } = ROLLS[roll];
  const turn = ([w, h]: Box): Box => [h, w];
  const ways = [boxes.map((b): Box => (b[0] <= use ? b : turn(b))), boxes.map((b): Box => (b[1] <= use ? turn(b) : b))];
  const fits = (b: Box) => (b[0] <= use && b[1] <= long) || (b[1] <= use && b[0] <= long);
  return { cm: (Math.ceil((Math.min(...ways.map((w) => rows(w, use))) * SPARE) / STEP) * STEP) / 10, split: !boxes.every(fits) };
}

const VINYL: Partial<Record<TechId, string>> = { textil: 'Vinil textil (para planchar)', vinil: 'Vinil permanente', exterior: 'Vinil para exterior' };
const SPELL: Record<string, string> = { marron: 'marrón' };
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
const color = (name: string) => cap(SPELL[name] ?? name);
const cm = (mm: number) => Math.ceil(mm / 10);
const count = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`;

/** Con imán o con alfiler. Si no se eligió, lo dice el nombre («… · Imán»). */
export const isMagnet = (d: Design) => (d.back ? d.back === 'iman' : /\bim[aá]n(es)?(?!\p{L})/iu.test(d.name));

const CRICUT = 'Cricut con tapete verde', CUTTER = 'Cricut, cortador o tijera';
const TOOLS: Record<TechId, string[]> = {
  textil: [CRICUT, 'Gancho para retirar vinil', 'Teflón o papel mantequilla'],
  impreso: ['Teflón o papel mantequilla'],
  vinil: [CRICUT, 'Gancho para retirar vinil', 'Espátula', 'Paño sin pelusa', 'Wincha'],
  exterior: [CRICUT, 'Gancho para retirar vinil', 'Espátula', 'Paño sin pelusa', 'Wincha'],
  adhesivo: [CRICUT, 'Impresora'],
  calado: ['Cricut con tapete azul (LightGrip) o Card Mat', 'Punta o rueda para marcar (Scoring Stylus o Scoring Wheel)', 'Plegadera o una regla para doblar'],
  plumon: ['Cricut con tapete azul (LightGrip)', 'Plumones de Cricut (el gel blanco para cartulina oscura)', 'Cinta de pintor, si la hoja no entra entera en el tapete'],
};
const HEAT: Partial<Record<ProductId, string[]>> = {
  polo: ['Plancha transfer, EasyPress o plancha sin vapor', 'Base firme y plana'],
  gorro: ['Plancha para gorros o plancha pequeña', 'Horma o toalla bien apretada'],
};

const adder = () => {
  const map = new Map<string, number>();
  return { add: (k: string, n: number) => map.set(k, (map.get(k) ?? 0) + n), list: () => [...map] };
};

/** La lista de un proyecto. Las copias salen de cada pieza; las que están en 0 no cuentan. */
export function needsOf(all: readonly Measured[], roll: Roll): Needs {
  const list = all.filter((m) => m.design.qty > 0), tools = new Set<string>(), buy: Group[] = [];
  const group = (title: string, lines: Line[], note?: string) => { if (lines.length) buy.push({ title, lines, note }); };

  // prendas y tomatodos (el auto ya lo tiene)
  const things = adder();
  for (const { design: d } of list) {
    const area = areaOf(d.shape);
    if (!area || area.product.id === 'auto' || area.product.contour) continue;
    const { product: p, size } = area, tone = p.colors.find(([hex]) => hex === (d.base ?? p.colors[0][0]))?.[1];
    const about = [size.label.charAt(0).toLowerCase() === size.label.charAt(0) || size.label.length > 3 ? size.label.toLowerCase() : `talla ${size.label}`, tone?.toLowerCase()].filter(Boolean).join(', ');
    things.add([p.id, size.id, d.base ?? '', p.label.toLowerCase(), p.plural.toLowerCase(), about].join('|'), d.qty);
  }
  group('Para comprar', things.list().map(([k, n]) => { const [id, size, base, one, many, about] = k.split('|'); return { key: [id, size, base].join(':'), text: `${count(n, one, many)}, ${about}` }; }));

  // vinil: por tipo y color, sumando todas las piezas
  for (const tech of ['textil', 'vinil', 'exterior'] as const) {
    const inks = new Map<string, Box[]>();
    for (const { design: d, inks: own } of list) if (areaOf(d.shape) && techOf(d) === tech) {
      for (const i of own) {
        const name = i.name.replace(/ \d+$/, '');
        inks.set(name, [...(inks.get(name) ?? []), ...Array.from({ length: d.qty }, () => i.box)]);
      }
    }
    const sized = [...inks].map(([name, boxes]) => ({ name, ...rollLength(boxes, roll) }));
    group(VINYL[tech]!, sized.map(({ name, cm: long }) => ({ key: `${tech}:${name}`, text: `${color(name)}: ≈ ${long} cm de largo`, full: `${VINYL[tech]!.replace(/ \(.*/, '')} ${color(name).toLowerCase()}: ≈ ${long} cm (rollo de ${ROLLS[roll].label} de ancho)` })),
      sized.some((s) => s.split) ? 'Una pieza es más larga que el tapete de 12 × 24 in: usa vinil para cortar sin tapete o córtala en dos partes.' : undefined);
  }

  // impresos: los hace otra persona, así que van por medida
  const prints = adder();
  for (const { design: d, art } of list) if (areaOf(d.shape) && techOf(d) === 'impreso') prints.add(`${cm(art[0])} × ${cm(art[1])} cm`, d.qty);
  group('Para mandar a imprimir', prints.list().map(([size, n]) => ({ key: `impreso:${size}`, text: `${count(n, 'impresión DTF', 'impresiones DTF')} de ${size}` })), 'Encárgalas con días de anticipación. Si la tela es poliéster claro, también puede ser sublimación.');

  // stickers: todos juntos en las mismas hojas
  const loose = list.filter(({ design: d }) => areaOf(d.shape)?.product.contour).flatMap(({ design: d, art: [w, h] }) => Array.from({ length: d.qty }, () => ({ w, h })));
  group('Stickers', loose.length ? [{ key: 'adhesivo', text: `Papel o vinil adhesivo imprimible, A4: ${count(pack(loose, A4).length, 'hoja', 'hojas')}` }] : [], 'Compra el que diga tu impresora: de tinta o láser. Lleva una hoja de más para el corte de prueba.');

  // botones e imanes
  const kits = adder(), sheets = adder();
  for (const { design: d } of list) if (isButton(d.shape)) { kits.add(`${d.shape}|${isMagnet(d) ? 'iman' : 'alfiler'}`, d.qty); sheets.add(d.shape, d.qty); }
  if (kits.list().length) {
    const pages = sheets.list().map(([s, n]) => [Math.ceil(n / perSheet(shapeOf(s as ShapeId))), Math.ceil(n / perCricut(shapeOf(s as ShapeId)))]);
    const [a4, print] = [0, 1].map((i) => pages.reduce((s, p) => s + p[i], 0));
    const magnets = kits.list().some(([k]) => k.endsWith('|iman'));
    group('Botones e imanes', [
      ...kits.list().map(([k, n]) => {
        const [id, back] = k.split('|') as [ShapeId, string], s = shapeOf(id);
        const what = `${back === 'iman' ? 'imán' : 'botón'}${s.family === 'round' ? '' : ` ${s.heart ? 'de corazón' : 'cuadrado'}`} de ${s.mm}`;
        return { key: `juego:${k.replace('|', ':')}`, text: `${count(n, 'juego', 'juegos')} para ${what}` };
      }),
      { key: 'papel', text: `Papel A4 de 100 a 120 g: ${count(a4, 'hoja', 'hojas')}${print > a4 ? ` (${print} si imprimes desde Design Space)` : ''}` },
    ], `Cada juego trae tapa, mica y base: lleva uno o dos de más.${magnets ? ' Los imanes, lejos de niños pequeños y mascotas: tragarse dos es una emergencia.' : ''}`);
    for (const [s] of sheets.list()) tools.add(`Botonera con molde de ${shapeOf(s as ShapeId).mm}`);
    tools.add('Impresora');
    tools.add(CUTTER);
  }

  // lo que acompaña a cada técnica
  const extra: Line[] = [], stuck = list.filter(({ design: d }) => areaOf(d.shape) && (techOf(d) === 'vinil' || techOf(d) === 'exterior') && d.qty);
  if (stuck.length) {
    const tape = rollLength(stuck.flatMap(({ design: d, art: [w, h] }) => Array.from({ length: d.qty }, (): Box => [w + 10, h + 10])), 30).cm;
    extra.push({ key: 'cinta', text: `Cinta de transferencia: ≈ ${tape} cm (rollo de 30 cm)` }, { key: 'alcohol', text: 'Alcohol isopropílico' });
  }
  if (stuck.some(({ design: d }) => techOf(d) === 'exterior')) extra.push({ key: 'cinta-pintor', text: 'Cinta de pintor' });
  if (list.some(({ design: d }) => areaOf(d.shape)?.product.id === 'gorro')) extra.push({ key: 'cinta-termica', text: 'Cinta térmica' });
  group('Otros', extra);

  for (const { design: d } of list) {
    const area = areaOf(d.shape);
    if (!area) continue;
    for (const t of [...TOOLS[techOf(d)], ...(HEAT[area.product.id] ?? [])]) tools.add(t);
  }
  if (tools.has(CRICUT)) tools.delete(CUTTER);
  return { buy, tools: [...tools] };
}

/** El mensaje para mandar: solo lo que falta. */
export const messageOf = (name: string, lines: readonly Line[], all = false) =>
  [`Para «${name}» ${all ? 'necesito' : 'me falta'}:`, ...lines.map((l) => `- ${l.full ?? l.text}`)].join('\n');
