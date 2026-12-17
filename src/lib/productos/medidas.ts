// Medidas a mano: una de fábrica con otro tamaño, y las que la persona guarda con nombre («Mi Yaris»). Solo datos.
// El diseño no apunta a la medida guardada: su superficie lleva los números (ver `superficies`), así que borrar o
// cambiar una medida guardada no le cambia nada a lo que ya se hizo con ella.
import { PRODUCTS, PRODUCT_IDS, type Product, type ProductId, type Size } from './catalogo';

/** Una medida completa: de qué producto, de cuál de fábrica sale, la medida del producto y el área de cada zona (mm). */
export interface Medida { product: ProductId; from: string; ref: number; zones: Record<string, [w: number, h: number]> }
export interface OwnSize extends Medida { id: string; name: string }

/** Lo que se puede escribir, en mm: ni medio centímetro ni más de lo que da un rollo. */
export const LIMITS = { min: 5, max: 3000 } as const;
export const round1 = (n: number) => Math.round(n * 10) / 10;
export const inRange = (n: unknown): n is number => typeof n === 'number' && Number.isFinite(n) && n >= LIMITS.min && n <= LIMITS.max;

/* ---------- de fábrica, escalada ---------- */

export const presetOf = (product: ProductId, id: string | undefined): Size | undefined => PRODUCTS[product].sizes.find((s) => s.id === id);

/** La de fábrica con otra medida de producto: todo crece igual (zonas al mm, dónde van y las demás referencias). */
export function scaled(base: Size, ref: number): Size {
  const k = ref / base.ref.main;
  if (k === 1) return base;
  const zones = Object.fromEntries(Object.entries(base.zones).map(([id, z]) => [id, { ...z, w: Math.round(z.w * k), h: Math.round(z.h * k), x: z.x * k, y: z.y * k }]));
  return { ...base, ref: Object.fromEntries(Object.entries(base.ref).map(([m, v]) => [m, v * k])) as Size['ref'], zones };
}

/** La medida que se ve hoy en una de fábrica, para empezar a cambiarla. */
export function medidaOf(product: ProductId, base: Size, ref = base.ref.main): Medida {
  const s = scaled(base, ref);
  return { product, from: base.id, ref: round1(ref), zones: Object.fromEntries(Object.entries(s.zones).map(([id, z]) => [id, [round1(z.w), round1(z.h)]])) };
}

/** La de fábrica más parecida: por la medida del producto, o por el área si el producto no tiene (un sticker). */
export function nearestPreset(product: ProductId, ref?: number, box?: [number, number]): Size {
  const p = PRODUCTS[product], want = ref ?? (box ? Math.max(...box) : undefined);
  if (want === undefined) return p.sizes.find((s) => s.id === p.defaultSize) ?? p.sizes[0];
  const by = (s: Size) => (p.measure || ref !== undefined ? s.ref.main : Math.max(...Object.values(s.zones).map((z) => Math.max(z.w, z.h))));
  return p.sizes.reduce((a, b) => (Math.abs(by(b) - want) < Math.abs(by(a) - want) ? b : a));
}

/* ---------- lo razonable ---------- */

export interface Aviso { level: 'stop' | 'warn'; text: string; zone?: string }
const cm = (mm: number) => String(round1(mm / 10)).replace('.', ',');
const span = (xs: number[]) => [Math.min(...xs), Math.max(...xs)] as const;

/** Lo que no cuadra en una medida: `stop` = no se puede usar; `warn` = se puede, pero conviene revisarla. */
export function avisos(m: Medida): Aviso[] {
  const p: Product = PRODUCTS[m.product], base = presetOf(m.product, m.from);
  if (!base) return [{ level: 'stop', text: 'Elige de qué medida parte.' }];
  const out: Aviso[] = [];
  const bad = (n: number) => !inRange(n);
  if (p.measure && bad(m.ref)) out.push({ level: 'stop', text: `${p.measure.label}: escribe una medida entre ${cm(LIMITS.min)} y ${cm(LIMITS.max)} cm.` });
  for (const [id, [w, h]] of Object.entries(m.zones)) if (bad(w) || bad(h)) out.push({ level: 'stop', zone: id, text: `${p.zones[id]}: escribe un ancho y un alto entre ${cm(LIMITS.min)} y ${cm(LIMITS.max)} cm.` });
  if (out.length) return out;

  if (p.measure) {
    const [lo, hi] = span(p.sizes.map((s) => s.ref.main));
    if (m.ref < lo * 0.75 || m.ref > hi * 1.3) out.push({ level: 'warn', text: `${p.measure.label} de ${cm(m.ref)} cm: las de fábrica van de ${cm(lo)} a ${cm(hi)} cm. Mídela otra vez.` });
  }
  const k = m.ref / base.ref.main;
  for (const [id, [w, h]] of Object.entries(m.zones)) {
    const zone = base.zones[id], name = p.zones[id];
    if (!zone) continue;
    const [wl, wh] = span(p.sizes.map((s) => s.zones[id].w)), [hl, hh] = span(p.sizes.map((s) => s.zones[id].h));
    const room = p.measure && !zone.rot && !zone.mesh ? m.ref * p.measure.room : undefined;
    if (room && w > room) out.push({ level: 'warn', zone: id, text: `${name}: ${cm(w)} cm de ancho no entra bien (${p.measure!.label.toLowerCase()}: ${cm(m.ref)} cm).` });
    else if (w > wh * 1.5 * Math.max(1, k) || h > hh * 1.5 * Math.max(1, k)) out.push({ level: 'warn', zone: id, text: `${name}: más grande que en cualquiera de fábrica (hasta ${cm(wh)} × ${cm(hh)} cm). Confirma que entre.` });
    else if (w < wl * 0.5 * Math.min(1, k) || h < hl * 0.5 * Math.min(1, k)) out.push({ level: 'warn', zone: id, text: `${name}: muy chica para ${p.label.toLowerCase()} (${cm(w)} × ${cm(h)} cm). Las letras no se van a leer.` });
  }
  return out;
}

/* ---------- las guardadas ---------- */

let list: OwnSize[] = [];
let gen = 0;
const sub = new Set<() => void>();

export const ownSizes = (product?: ProductId) => (product ? list.filter((o) => o.product === product) : list);
export const ownSize = (id: string | undefined) => list.find((o) => o.id === id);
/** Cambia cada vez que cambian las guardadas: quien guarda algo calculado con ellas lo rehace. */
export const ownGen = () => gen;
export const onOwnSizes = (fn: () => void) => sub.add(fn);
export function setOwnSizes(raw: unknown) {
  list = cleanOwn(raw);
  gen++;
  sub.forEach((fn) => fn());
}

const OWN_ID = /^[a-z0-9]{4,16}$/;
/** Lo que viene del navegador o de una copia: se queda solo lo que se puede usar; una zona que falta sale de la de fábrica. */
export function cleanOwn(raw: unknown): OwnSize[] {
  if (!Array.isArray(raw)) return [];
  const seen = new Set<string>();
  return raw.flatMap((x): OwnSize[] => {
    if (typeof x !== 'object' || x === null) return [];
    const o = x as Record<string, unknown>, product = o.product as ProductId;
    if (!PRODUCT_IDS.includes(product) || typeof o.id !== 'string' || !OWN_ID.test(o.id) || seen.has(o.id)) return [];
    const base = presetOf(product, o.from as string);
    if (!base || typeof o.name !== 'string' || !o.name.trim()) return [];
    const ref = PRODUCTS[product].measure && inRange(o.ref) ? round1(o.ref) : base.ref.main, start = medidaOf(product, base, ref);
    const got = (typeof o.zones === 'object' && o.zones !== null ? o.zones : {}) as Record<string, unknown>;
    const zones = Object.fromEntries(Object.entries(start.zones).map(([id, def]) => {
      const z = got[id];
      return [id, Array.isArray(z) && z.length === 2 && z.every(inRange) ? (z.map(round1) as [number, number]) : def];
    }));
    seen.add(o.id);
    return [{ id: o.id, name: o.name.trim().slice(0, 40), product, from: base.id, ref, zones }];
  });
}
