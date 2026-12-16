// Una pieza de lugar en botón redondo de 58 mm. No es el cuadrado recortado: se arma de nuevo con lo mismo, como una medalla.
//   · el dibujo, en una ventana redonda;
//   · un aro con la franja del lugar, la misma del zócalo, doblada por el borde. Arriba dice qué es;
//   · el zócalo como exergo, con el nombre derecho y, debajo, el motivo chico que en el cuadrado une con la pieza de abajo.
// Aquí nada tiene que encajar con otra pieza, así que el motivo de los costados no va.
import { contrast, norm } from '../../../botones/color';
import { SHAPES } from '../../../botones/config';
import { scaleLayer } from '../../../botones/group';
import { CURVE_K, type Layer, type ShapeLayer } from '../../../botones/model';
import { slot } from '../../../botones/templates/fotos/_comun';
import { drawing, text, type Made, type Template } from '../../../botones/templates/kit';
import { FRANJA, NOMBRE, TITULO } from '../../rotulo';
import type { Pt } from './_dibujo';

export interface Redondo {
  /** Tamaño del dibujo respecto del cuadrado, y cuánto se corre. */
  k?: number; dx?: number; dy?: number;
  /** Alto de la franja en el aro, en mm. */
  alto?: number;
  /** Colores: del aro, de su filo de adentro y de la letra de arriba. */
  aro?: string; filo?: string; letra?: string;
  /** Capas del dibujo que no van. */
  sin?: RegExp;
  /** De estas capas, los trazos que no van, según su centro en el cuadrado. */
  quita?: readonly [capas: RegExp, va: (x: number, y: number) => boolean];
  /** Capas que en el cuadrado llegan hasta un marco y aquí se estiran hasta el aro. */
  ancho?: RegExp;
  /** De dónde sale la franja del aro, si no es la de siempre. */
  franja?: RegExp;
  /** La franja es una sola línea que no se corta en motivos. */
  continua?: boolean;
  /** Tamaño del motivo de abajo. */
  chico?: number;
}
/** Lo propio de cada ciudad: el filo del aro y, donde hace falta, lo que no va o el tamaño. */
const CIUDAD: Record<string, Redondo> = {
  cusco: { filo: '#f4b731' }, andahuaylas: { filo: '#fbc02f' }, arequipa: { filo: '#fffdf5' }, huancayo: { filo: '#fbead0' }, huanuco: { filo: '#f2e6cf' }, machupicchu: { filo: '#2a1710', letra: '#fdf3d6' }, piura: { filo: '#b94a26' }, pucallpa: { filo: '#dc9b34' },
  ayacucho: { sin: /^Cajón/ }, iquitos: { sin: /^Margen/, k: 0.98 }, puno: { continua: true },
  // en Lima la franja del nombre son cuatro losetas: se completa con las del cintillo
  lima: { aro: '#1c3691', letra: '#fbf4e4', filo: '#f6bb2e', franja: /^(Zócalo, cintillo|Franja sin nombre)/, chico: 1 },
};
/** Radio de la cara, de la ventana y del medio del aro; hasta dónde se pinta, y dónde empieza el exergo. */
const CARA = SHAPES.round.face / 2, VENTANA = 24.5, ARO = (CARA + VENTANA) / 2 - 0.25, FUERA = 36, PISO = 11;
/** En el cuadrado, el zócalo empieza aquí y el motivo de abajo está en el corte. */
const ZOCALO = 12.4, CORTE = 25;

type Trazo = { pts: Pt[]; cierra: boolean };
/** Lee un trazo y lo deja en puntos: las curvas, en tramos cortos. */
const lee = (d: string): Trazo[] => {
  const out: Trazo[] = []; let x = 0, y = 0, x0 = 0, y0 = 0, t: Trazo | undefined, jala: Pt | undefined;
  const va = (a: number, b: number) => { if (!t) { t = { pts: [[x0, y0]], cierra: false }; out.push(t); } t.pts.push([a, b]); x = a; y = b; };
  for (const [, c, r] of d.matchAll(/([a-zA-Z])([^a-zA-Z]*)/g)) {
    const v = (r.match(/-?(?:\d+\.?\d*|\.\d+)(?:e-?\d+)?/g) ?? []).map(Number), C = c.toUpperCase(), rel = c !== C, paso = { M: 2, L: 2, H: 1, V: 1, Q: 4, T: 2, C: 6, S: 4, A: 7, Z: 0 }[C];
    if (paso === undefined) throw new Error(`Trazo con «${c}», que aún no se lee`);
    if (C === 'Z') { if (t) t.cierra = true; t = undefined; x = x0; y = y0; continue; }
    for (let i = 0; i < v.length; i += paso) {
      const w = v.slice(i, i + paso), ox = rel ? x : 0, oy = rel ? y : 0;
      if (C === 'M' && i === 0) { x = x0 = ox + w[0]; y = y0 = oy + w[1]; t = { pts: [[x, y]], cierra: false }; out.push(t); }
      else if (C === 'M' || C === 'L') va(ox + w[0], oy + w[1]);
      else if (C === 'H') va(ox + w[0], y);
      else if (C === 'V') va(x, oy + w[0]);
      else if (C === 'A') arco(x, y, w, ox + w[5], oy + w[6]).forEach(([a, b]) => va(a, b));
      else { const p: Pt[] = [[x, y]]; if (C === 'S' || C === 'T') p.push(jala ? [2 * x - jala[0], 2 * y - jala[1]] : [x, y]); for (let j = 0; j < w.length; j += 2) p.push([ox + w[j], oy + w[j + 1]]);
        for (let s = 1; s <= 5; s++) { let q = p; while (q.length > 1) q = q.slice(1).map(([a, b], j): Pt => [q[j][0] + ((a - q[j][0]) * s) / 5, q[j][1] + ((b - q[j][1]) * s) / 5]); va(...q[0]); } jala = p[p.length - 2]; continue; }
      jala = undefined;
    }
  }
  return out;
};
const arco = (x: number, y: number, [rx, ry, giro, grande, barre]: number[], a: number, b: number): Pt[] => {
  if (!rx || !ry) return [[a, b]];
  const f = (giro * Math.PI) / 180, c = Math.cos(f), s = Math.sin(f), u = (c * (x - a) + s * (y - b)) / 2, v = (-s * (x - a) + c * (y - b)) / 2, l = Math.sqrt(Math.max(1, (u / rx) ** 2 + (v / ry) ** 2)), p = rx * l, q = ry * l;
  const m = (grande === barre ? -1 : 1) * Math.sqrt(Math.max(0, (p * p * q * q - p * p * v * v - q * q * u * u) / (p * p * v * v + q * q * u * u || 1))), cu = (m * p * v) / q, cv = (-m * q * u) / p;
  const t0 = Math.atan2((v - cv) / q, (u - cu) / p); let dt = Math.atan2((-v - cv) / q, (-u - cu) / p) - t0;
  if (barre && dt < 0) dt += 2 * Math.PI; if (!barre && dt > 0) dt -= 2 * Math.PI;
  const k = Math.max(2, Math.ceil(Math.abs(dt) / (Math.PI / 5)));
  return Array.from({ length: k }, (_, i): Pt => { const t = t0 + (dt * (i + 1)) / k, e = p * Math.cos(t), g = q * Math.sin(t); return [c * e - s * g + (x + a) / 2, s * e + c * g + (y + b) / 2]; });
};
/** Los trazos de una capa en mm, y de vuelta. Se guardan de a 0,05 mm, cada punto desde el anterior. */
const PASO = 0.05;
const trazos = (l: ShapeLayer): Trazo[] => { const { d, box } = l.drawing!, kx = l.w / box[0], ky = l.h / box[1]; return lee(d).map((t) => ({ ...t, pts: t.pts.map(([x, y]): Pt => [x * kx + l.x, y * ky + l.y]) })); };
const escribe = (ts: readonly Trazo[]): string[] => {
  const out = [''];
  for (const { pts, cierra } of ts) {
    let [x, y] = pts[0].map((v) => Math.round(v / PASO)), d = `M${x} ${y}`, k = 0;
    for (const [a, b] of pts.slice(1)) { const u = Math.round(a / PASO) - x, v = Math.round(b / PASO) - y; if (!u && !v) continue; d += `${k++ ? (u < 0 ? '' : ' ') : 'l'}${u}${v < 0 ? '' : ' '}${v}`; x += u; y += v; }
    if (!k) { if (cierra) continue; d += 'h1'; }
    if (cierra) d += 'z';
    if (out[out.length - 1].length + d.length > 7800) out.push('');
    out[out.length - 1] += d;
  }
  return out.filter(Boolean);
};
const LADO = FUERA * 2;
const con = (l: ShapeLayer, ts: readonly Trazo[], name: string, grosor = 1): Layer[] => escribe(ts).map((d, i) => {
  const { holes } = l.drawing!;
  return { ...l, name: `${name}${i ? `, sigue ${i}` : ''}`, x: 0, y: 0, w: LADO, h: LADO, hidden: false, stroke: Math.round(l.stroke * grosor * 100) / 100, ...(l.dash ? { dash: Math.round(l.dash * grosor * 100) / 100 } : {}), drawing: { d, box: [LADO / PASO, LADO / PASO], ...(holes ? { holes } : {}) } };
});
const mueve = (ts: readonly Trazo[], f: (p: Pt) => Pt): Trazo[] => ts.map((t) => ({ ...t, pts: t.pts.map(f) }));
const caja = (ts: readonly Trazo[]) => { const p = ts.flatMap((t) => t.pts), x = p.map((q) => q[0]), y = p.map((q) => q[1]), m = (v: number[], g: (...n: number[]) => number) => v.reduce((a, b) => g(a, b)); return { x0: m(x, Math.min), x1: m(x, Math.max), y0: m(y, Math.min), y1: m(y, Math.max) }; };
/** Lo que se repite cada 50 mm, seguido hasta `hasta` por cada lado. */
const sigue = (ts: readonly Trazo[], hasta: number): Trazo[] => ts.flatMap((t) => {
  const { x0, x1 } = caja([t]), largo = x1 - x0 > 40, medio = (x0 + x1) / 2;
  // cada motivo una sola vez, y de ahí sus copias
  if (!largo && (medio < -CORTE - 0.01 || medio >= CORTE - 0.01)) return [];
  const k = Math.ceil(hasta / 50) + 1;
  return Array.from({ length: 2 * k + 1 }, (_, i) => (i - k) * 50).filter((d) => x1 + d > -hasta && x0 + d < hasta).map((d) => ({ ...t, pts: t.pts.map(([x, y]): Pt => [x + d, y]) }));
});
/** Parte los tramos largos, para que se puedan doblar. */
const fino = (t: Trazo): Trazo => ({ ...t, pts: [...t.pts, ...(t.cierra ? [t.pts[0]] : [])].flatMap((p, i, all) => { if (!i) return [p]; const a = all[i - 1], k = Math.max(1, Math.ceil(Math.abs(p[0] - a[0]) / 2)); return Array.from({ length: k }, (_, j): Pt => [a[0] + ((p[0] - a[0]) * (j + 1)) / k, a[1] + ((p[1] - a[1]) * (j + 1)) / k]); }) });

const polar = (r: number, g: number) => `${Math.round(Math.sin(g) * r * 100) / 100} ${Math.round(-Math.cos(g) * r * 100) / 100}`;
const largoDe = (s: string, size: number) => [...s].reduce((a, c) => a + (/[ iíljtfrI.,’']/.test(c) ? 0.34 : /[mwMW]/.test(c) ? 0.88 : /[A-ZÁÉÍÓÚÑ]/.test(c) ? 0.68 : 0.57), 0) * size + s.length * 0.1;
const pieza = (name: string, d: string, o: Partial<ShapeLayer>): Layer => drawing(d, [LADO, LADO], { name, ...o });

/** El cuadrado `m`, armado en redondo. */
export const redondo = (m: Made, { k, dx = 0, dy = 0, alto = 3.1, aro, filo, letra, sin, quita, ancho, franja: cual, continua: entera, chico }: Redondo = {}): Made => {
  const es = (r: RegExp) => m.layers.filter((l): l is ShapeLayer => l.type === 'shape' && r.test(l.name)), empieza = (s: string) => es(new RegExp(`^${s}`));
  const pie = m.layers.find((l) => l.type === 'text' && l.name === 'Qué es'), titulo = m.layers.some((l) => l.name === TITULO), hay = new Set(m.layers.filter((l) => / de unión|^Zócalo| del zócalo$|^Cantonera|^Qué es$|^Marco|^Frase$/.test(l.name) || l.name.startsWith(NOMBRE) || l.name.startsWith(FRANJA)));
  const zocalo = es(/^Zócalo| del zócalo$/), campo = aro ?? zocalo.find((l) => l.name === 'Zócalo')!.fill, nombre = empieza(NOMBRE), franja = empieza(FRANJA), doblar = cual ? es(cual) : franja, t0 = k ?? (titulo ? 0.88 : 0.94);
  const orilla = filo ?? (() => { const l = zocalo.find((x) => x.name !== 'Zócalo' && /filo|línea|filete|labio|cordón|soguilla|barro|banda|canto|cinta/.test(x.name)); return l && (l.filled ? l.fill : l.strokeColor); })();
  const dibujo = m.layers.filter((l) => !hay.has(l) && !sin?.test(l.name)).flatMap((l) => (l.type === 'shape' && quita?.[0].test(l.name) ? con(l, trazos(l).filter((t) => { const c = caja([t]); return !quita[1]((c.x0 + c.x1) / 2, (c.y0 + c.y1) / 2); }), l.name) : [l])).map((l) => { const c = structuredClone(l); scaleLayer(c, l, t0, [0, 0]); c.x += dx; if (c.type === 'shape' && ancho?.test(l.name)) c.w *= 1.3; c.y = Math.round((c.y + PISO - ZOCALO * t0 + dy) * 100) / 100; return c.type === 'image' && c.name === 'Foto' ? slot(-25, -25, 25, PISO + 0.5, { name: 'Foto' }) : c; });
  // la franja, doblada por el aro
  const dice = pie?.type === 'text' ? pie.text : '', g = dice ? (largoDe(dice, 2.3) / 2 + 1.2) / ARO : 0;
  const b = caja(doblar.flatMap(trazos)), s = Math.min(0.8, alto / (b.y1 - b.y0)), medio = (b.y0 + b.y1) / 2, fin = (ARO * Math.acos(-PISO / ARO)) / s;
  const seguida = doblar.map((l) => ({ l, ts: sigue(trazos(l), fin + 8).map((t) => ({ t, ...caja([t]) })) }));
  // los motivos enteros: lo que se toca es uno solo. El que cae en el rótulo o en el zócalo no va; si la franja es continua, el campo la tapa
  const grupos: [number, number][] = [];
  for (const { x0, x1 } of seguida.flatMap((x) => x.ts).sort((p, q) => p.x0 - q.x0)) { const u = grupos[grupos.length - 1]; if (u && x0 < u[1] - 0.05) u[1] = Math.max(u[1], x1); else grupos.push([x0, x1]); }
  const continua = entera || grupos.some(([p, q]) => q - p > 22), va = (x0: number, x1: number) => { if (continua) return true; const [p, q] = grupos.find(([p, q]) => x0 >= p - 0.01 && x1 <= q + 0.01)!; return !(p < (g * ARO) / s && q > (-g * ARO) / s && g) && p > -fin + 0.4 && q < fin - 0.4; };
  const doblada = seguida.flatMap(({ l, ts }) => con(l, mueve(ts.filter((t) => va(t.x0, t.x1)).map((t) => fino(t.t)), ([x, y]) => { const h = (x * s) / ARO, r = ARO - (y - medio) * s; return [Math.sin(h) * r, -Math.cos(h) * r]; }), `Aro, franja${l.name.replace(FRANJA, '').replace(/^Zócalo/, '')}`, s));
  const exergo = (ts: Trazo[]) => mueve(ts, ([x, y]) => [x, y - ZOCALO + PISO]);
  // hay ciudades donde el filo del zócalo va pintado con el motivo de unión
  const orla = es(/ de unión/).map((l) => ({ l, ts: trazos(l).filter((t) => { const c = caja([t]); return c.y0 > ZOCALO - 1 && c.y1 < ZOCALO + 2.4; }) })).filter((x) => x.ts.length);
  // el motivo de abajo: en el cuadrado cae en el corte
  const chicos = es(/ de unión/).map((l) => ({ l, ts: trazos(l).filter((t) => { const c = caja([t]); return Math.abs((c.x0 + c.x1) / 2) < 9 && c.y0 > 16; }) })).filter((x) => x.ts.length);
  const c = chicos.length ? caja(chicos.flatMap((x) => x.ts)) : undefined, q = chico ?? (c ? Math.min(0.8, 4.6 / (c.y1 - c.y0)) : 1);
  // la letra de arriba es la del nombre, para que sea la misma en toda la ciudad; si en el aro no se lee, la clara o la oscura
  const en = (c: string) => contrast(norm(c), norm(campo)), mejor = (cs: string[]) => cs.sort((p, q) => en(q) - en(p))[0], suya = mejor(nombre.map((l) => (l.filled ? l.fill : l.strokeColor)));
  const tono = letra ?? (en(suya) >= 4.5 ? suya : mejor(['#fbf1dc', '#1d1410']));
  return {
    bg: m.bg,
    layers: [
      ...dibujo,
      pieza('Aro', `M${FUERA} 0A${FUERA} ${FUERA} 0 1 0 ${-FUERA} 0A${FUERA} ${FUERA} 0 1 0 ${FUERA} 0ZM${VENTANA} 0A${VENTANA} ${VENTANA} 0 1 1 ${-VENTANA} 0A${VENTANA} ${VENTANA} 0 1 1 ${VENTANA} 0Z`, { fill: campo }),
      ...doblada,
      ...(orilla ? [pieza('Aro, filo', `M${VENTANA} 0A${VENTANA} ${VENTANA} 0 1 1 ${-VENTANA} 0A${VENTANA} ${VENTANA} 0 1 1 ${VENTANA} 0Z`, { filled: false, stroke: 0.6, strokeColor: orilla })] : []),
      ...(dice && continua ? [pieza('Aro, campo del rótulo', `M${polar(VENTANA + 0.3, -g)}L${polar(FUERA, -g)}A${FUERA} ${FUERA} 0 0 1 ${polar(FUERA, g)}L${polar(VENTANA + 0.3, g)}A${VENTANA + 0.3} ${VENTANA + 0.3} 0 0 0 ${polar(VENTANA + 0.3, -g)}Z`, { fill: campo })] : []),
      ...zocalo.flatMap((l) => l.name === 'Zócalo' && l.drawing!.d.length < 40 ? [pieza(l.name, `M${-FUERA} ${PISO}H${FUERA}V${FUERA}H${-FUERA}Z`, { fill: campo })] : con(l, exergo(sigue(trazos(l).filter((t) => { const c = caja([t]); return c.y1 > ZOCALO - 1 && c.y0 > ZOCALO - 4; }), FUERA)).map((t) => l.name === 'Zócalo' ? { ...t, pts: t.pts.map(([x, y]): Pt => [x, y > 22 ? FUERA : y]) } : t), l.name)),
      ...orla.flatMap(({ l, ts }) => con(l, exergo(sigue(ts, FUERA)), l.name.replace(/^.*de unión/, 'Zócalo, filo'))),
      ...(titulo ? franja : nombre).flatMap((l) => con(l, exergo(titulo ? sigue(trazos(l), FUERA) : trazos(l)), l.name.replace(FRANJA, 'Zócalo, franja'))),
      ...chicos.flatMap(({ l, ts }) => con(l, mueve(ts, ([x, y]) => [x * q, (y - CORTE) * q + 23.6]), l.name.replace(' de unión', ' de abajo'), q)),
      ...(pie?.type === 'text' ? [text(dice, { ...pie, size: 2.3, color: tono, spacing: 0.1, rot: 0, corner: undefined, curve: CURVE_K / ARO, x: 0, y: -ARO })] : []),
    ],
  };
};

/** Suma a una plantilla cuadrada su versión en redondo. */
export const enRedondo = (t: Template, o: Redondo = {}): Template => ({ ...t, variants: { ...t.variants, round: () => redondo(t.make('square'), { ...CIUDAD[t.id.split('-')[1]], ...o }) } });
