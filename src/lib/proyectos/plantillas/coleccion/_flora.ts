// Plantas y animales del Perú para la orilla de una ruta, dibujados de fotos de cada especie. El hábitat sale de la memoria del Mapa
// Nacional de Ecosistemas (MINAM, 2019); los cactus, de los estudios del cerro Umarcata, camino a Canta. Ver docs/v2/biomas.md.
// Cada uno se apoya en (x, y); `k` = 1 es su tamaño en un imán de 50 mm.
import type { Layer } from '../../../botones/model';
import { claro, curva, tierra } from '../_coleccion';
import { n } from '../_trazos';
import { BARRO, LUZ, MADERA, MONTE, OXIDO, PAJA, PIEDRA, ROJA, ROSA, VERDE, azar, capa, caja, follaje, puesto, rama, suave, type Pt } from './_biomas';

/** Lana de la Espostoa y corteza del cetico; amarillo de amancaes y retama; corteza verde del ceibo; hojas grises de la puya. */
export const LANA = '#e4ddcb', GUALDA = '#f2c230', CEIBO = '#94a06a', PUYA = '#7c9273', NIEBLA = '#cfdccb', ALTURA = '#a9d0d4', TOTORA = '#a8a24c';
export const PROPIOS_FLORA: readonly string[] = [LANA, GUALDA, CEIBO, PUYA, NIEBLA, ALTURA, TOTORA];
type Eje = readonly (readonly [number, number, number])[];
const punto = (x: number, y: number, r: number) => `M${n(x - r)} ${n(y)}a${n(r)} ${n(r)} 0 1 1 ${n(2 * r)} 0a${n(r)} ${n(r)} 0 1 1 ${n(-2 * r)} 0Z`;
/** El mismo eje con puntos entre medio: dobla sin esquinas y engorda de a pocos. */
const fino = (e: Eje, q = 4): Eje => e.length < 3 ? e : e.slice(0, -1).flatMap((b, i) => {
  const a = e[Math.max(0, i - 1)], c = e[i + 1], d = e[Math.min(e.length - 1, i + 2)];
  return Array.from({ length: q }, (_, j) => { const t = j / q, at = (m: 0 | 1 | 2) => 0.5 * (2 * b[m] + (c[m] - a[m]) * t + (2 * a[m] - 5 * b[m] + 4 * c[m] - d[m]) * t * t + (3 * b[m] - a[m] - 3 * c[m] + d[m]) * t ** 3); return [at(0), at(1), Math.max(0.02, at(2))] as const; });
}).concat([e.at(-1)!]);
const mover = (x: number, y: number, k: number, s = 1) => (e: Eje) => rama(fino(e, e.length > 7 ? 1 : e.length > 4 ? 3 : 4).map(([u, v, w]) => [x + u * k * s, y + v * k, w * k] as const));
/** Hoja de espada: ancha abajo, en punta, y cae un poco. */
const espada = (x: number, y: number, grados: number, l: number, w: number, cae = 0, q = 2): Pt[] => {
  const a = (grados * Math.PI) / 180, c = Math.cos(a), s = Math.sin(a);
  return rama(fino([[x, y, w * 0.6], [x + c * l * 0.4, y + s * l * 0.4 + cae * 0.1, w], [x + c * l * 0.75, y + s * l * 0.75 + cae * 0.5, w * 0.6], [x + c * l, y + s * l + cae, 0.02]], q));
};

/* ---------- costa y valles secos ---------- */

/** Neoraimondia: no tiene tronco. Ocho columnas gruesas salen del suelo, se abren y suben; por las costillas bajan areolas pardas. */
export function candelabro(x: number, y: number, k: number, s: 1 | -1 = 1): Layer[] {
  const ejes = ([[-0.9, -4.2, 5.6, 1.2], [-0.7, -2.7, 8.6, 1.35], [-0.2, -1, 10.6, 1.45], [0.2, 0.8, 9.2, 1.4], [0.6, 2.5, 7.4, 1.35], [0.9, 4.1, 4.8, 1.2]] as const).map(([a, b, h, w]): Eje => {
    const eje = curva([a, 0.3], [[a * 1.3, -0.5], [b, -0.5], [b, -2]], [[b, -3], [b, -h + 1.4], [b * 0.98, -h]]).filter((_, i) => i % 4 === 0), [pu, pv] = eje.at(-1)!;
    return [...eje.map(([u, v], i) => [u, v, w * (i === 0 ? 0.8 : 1)] as const), [pu, pv - w * 0.3, w * 0.82] as const, [pu, pv - w * 0.48, w * 0.45] as const, [pu, pv - w * 0.54, 0.05] as const];
  });
  const m = mover(x, y, k, s), lomo = (d: number) => ejes.map((e) => m(e.slice(1).map(([u, v, w], i, l) => [u + d * w, v, i === l.length - 1 ? 0.02 : 0.16] as const)));
  const areolas = ejes.flatMap((e) => [-0.26, 0.26].flatMap((d) => e.slice(3, -3).map(([u, v, w]) => punto(x + (u + d * w) * k * s, y + v * k, 0.2 * k))));
  return [capa('Cactus candelabro', MONTE, ejes.map(m)), capa('Costillas del cactus', VERDE, [...lomo(-0.02)]), capa('Areolas del cactus', BARRO, areolas.join(''))];
}
/** Espostoa: columnas cubiertas de lana blanca, con una franja parda a un lado, de donde salen las flores. */
export function lanudo(x: number, y: number, k: number, s: 1 | -1 = 1): Layer[] {
  const cols = [[-1.7, 4.6, 1.15], [0, 6.8, 1.3], [1.75, 3.4, 1.1]] as const, m = mover(x, y, k, s);
  const cuerpo = cols.map(([u, h, w]) => m([[u * 0.7, 0.2, w * 0.8], [u, -1, w], [u, -h + 0.7, w], [u, -h + 0.24, w * 0.8], [u, -h + 0.04, w * 0.42], [u, -h, 0.05]]));
  const r = azar(19), pelo = cols.flatMap(([u, h, w]) => Array.from({ length: Math.round(h * 2.6) }, () => { const a = (r() - 0.5) * w * 0.7, v = -0.6 - r() * (h - 1.4); return m([[u + a, v, 0.09], [u + a + (r() - 0.5) * 0.2, v - 0.55, 0.05]]); }));
  return [capa('Cactus lanudo', LANA, cuerpo), capa('Lana del cactus', PIEDRA, pelo), capa('Franja del cactus', BARRO, cols.slice(0, 2).map(([u, h, w]) => m([[u + w * 0.36, -h * 0.5, 0.1], [u + w * 0.38, -h * 0.72, 0.34], [u + w * 0.3, -h + 0.35, 0.2]])))];
}
/** Melocactus: un globo con costillas y, encima, el gorro de lana. */
export const melon = (x: number, y: number, k: number): Layer[] => {
  const p = puesto(x, y, k);
  return [
    capa('Melocactus', MONTE, [p(suave([[-1.3, 0.1], [-1.55, -0.9], [-1, -1.9], [0, -2.15], [1, -1.9], [1.55, -0.9], [1.3, 0.1]]))]),
    capa('Costillas del melocactus', LUZ, [-0.95, -0.45, 0.1, 0.65, 1.1].map((u) => rama([[x + u * 0.7 * k, y - 1.9 * k, 0.04], [x + u * k, y - 0.9 * k, 0.17 * k], [x + u * 0.85 * k, y, 0.05]]))),
    capa('Gorro del melocactus', ROJA, [p(suave([[-0.62, -1.9], [-0.55, -2.6], [0, -2.85], [0.55, -2.6], [0.62, -1.9], [0, -1.75]]))]),
  ];
};
/** Ceibo del bosque seco: tronco hinchado y verde, copa sin hojas en la época seca. */
export function ceibo(x: number, y: number, k: number, s = 7): Layer[] {
  const r = azar(s), ejes: Pt[][] = [mover(x, y, k)([[0, 0.3, 4], [0, -0.5, 2.9], [0, -1.4, 2.5], [0, -3.2, 2.9], [0, -5, 2.1], [0, -6, 1.5]])];
  const brazo = (px: number, py: number, g: number, l: number, w: number, nivel: number): void => {
    const a = (g * Math.PI) / 180, dobla = (r() - 0.5) * 0.5, qx = px + Math.cos(a) * l, qy = py + Math.sin(a) * l, mx = (px + qx) / 2 + dobla * l * 0.4 * Math.sin(a), my = (py + qy) / 2 - dobla * l * 0.3;
    ejes.push(rama(nivel ? [[px, py, w], [mx, my, w * 0.8], [qx, qy, w * 0.56]] : [[px, py, w], [qx, qy, w * 0.5]]));
    if (nivel) for (const d of nivel > 2 ? [-28, 4, 34] : [-27, 25]) brazo(qx, qy, g + d + (r() - 0.5) * 16 + (g < -90 ? -5 : 5), l * (0.66 + r() * 0.14), w * 0.56, nivel - 1);
  };
  for (const g of [-158, -124, -88, -54, -22]) brazo(x + Math.cos((g * Math.PI) / 180) * 0.5 * k, y - 5.2 * k, g, 2.7 * k, 0.86 * k, 3);
  return [capa('Ceibo', CEIBO, ejes), capa('Sombra del ceibo', MONTE, [mover(x, y, k)([[1.2, 0.2, 0.6], [0.95, -1.2, 0.36], [1.06, -3.2, 0.5], [0.7, -5, 0.04]])], { opacity: 0.55 })];
}
/** Flor de amancaes: seis pétalos finos que se echan atrás y la copa con sus rayas verdes. Crece en grupo, entre hojas anchas. */
export function amancaes(x: number, y: number, k: number, s = 3): Layer[] {
  const r = azar(s), matas = ([[-2.6, 3.4, -1], [0, 4.6, 1], [2.5, 3, 1]] as const).map(([u, h, d]) => ({ u: u + (r() - 0.5) * 0.4, h, d }));
  const hojas = matas.flatMap(({ u }) => [-150, -118, -62, -28].map((g) => espada(x + u * k, y, g + r() * 14 - 7, (2 + r()) * k, 0.62 * k, 0.5 * k)));
  const flor = matas.map(({ u, h, d }) => {
    const cx = x + (u + d * 0.5) * k, cy = y - h * k, p = puesto(cx, cy, k);
    return {
      tallo: rama([[x + u * k, y, 0.3 * k], [x + u * k, y - h * 0.7 * k, 0.24 * k], [cx, cy, 0.22 * k]]),
      petalos: [-172, -136, -104, -70, -40, -6].map((g) => espada(cx, cy - 0.2 * k, g, 2 * k, 0.3 * k, 0.7 * k)),
      copa: p(suave([[-0.5, -0.5], [0.5, -0.5], [1.06, 0.45], [0.62, 0.35], [0.36, 0.72], [0, 0.46], [-0.36, 0.72], [-0.62, 0.35], [-1.06, 0.45]], 4)),
      rayas: [-0.42, 0, 0.42].map((a) => rama([[cx + a * 0.4 * k, cy - 0.3 * k, 0.14 * k], [cx + a * k, cy + 0.34 * k, 0.04]])),
    };
  });
  return [capa('Amancaes, hojas', MONTE, [...hojas, ...flor.map((f) => f.tallo)]), capa('Amancaes', GUALDA, flor.flatMap((f) => f.petalos)), capa('Amancaes, copa', GUALDA, flor.map((f) => f.copa)), capa('Amancaes, rayas', VERDE, flor.flatMap((f) => f.rayas))];
}
/** Mangle: las raíces bajan en arco hasta el agua y la copa es cerrada. */
export function mangle(x: number, y: number, k: number, s = 5): Layer[] {
  const raiz = (u: number, alto: number) => curva([0, -alto], [[u * 0.5, -alto - 0.3], [u * 0.95, -alto * 0.7], [u, 0.2]]).filter((_, i) => i % 4 === 0).map(([a, b]) => [a, b, 0.34] as const), m = mover(x, y, k);
  return [
    capa('Mangle, raíces', MADERA, [...([[-4.4, 4], [-3, 3.7], [-1.7, 3.2], [1.5, 3.2], [2.8, 3.8], [4.2, 4.2], [-0.5, 2.8], [5.4, 3.4]] as const).map(([u, a]) => m(raiz(u, a))), m([[0, -2.6, 0.7], [0.2, -4.6, 0.9], [-0.2, -7, 0.6]]), m([[0.1, -4.4, 0.6], [2.4, -6.6, 0.4]]), m([[0, -4.8, 0.5], [-2.6, -6.8, 0.36]])]),
    capa('Mangle, copa', MONTE, follaje(x, y - 7 * k, 5.6 * k, 2.8 * k, s)), capa('Mangle, luz', VERDE, follaje(x, y - 7 * k, 5.6 * k, 2.8 * k, s + 2, true)),
  ];
}
/** Pelícano peruano de perfil, posado: pico largo pegado al cuello. */
export const pelicano = (x: number, y: number, k: number, s: 1 | -1 = 1): Layer[] => {
  const e = (p: readonly Pt[]) => suave(p, 5).map(([u, v]): Pt => [x + u * k * s, y + v * k]);
  return [
    capa('Pelícano', tierra, [e([[-3, -0.7], [-2.2, -1.9], [-0.6, -2.7], [0.8, -2.6], [1.4, -1.6], [0.8, -0.7], [-0.8, -0.5], [-2, -0.6]]), caja(x - 0.2 * k, y - 0.9 * k, 0.2 * k, 0.95 * k), caja(x + 0.35 * k, y - 0.9 * k, 0.2 * k, 0.95 * k)]),
    capa('Pelícano, cuello', claro, [e([[0.5, -1.4], [0.3, -2.8], [0.5, -4.1], [1.2, -4.9], [2, -4.6], [2, -4.1], [1.3, -3.8], [1.3, -2.8], [1.5, -1.7], [1, -1.2]])]),
    capa('Pelícano, pico', GUALDA, [e([[1.8, -4.7], [3, -3.9], [4, -2.5], [3.1, -2.9], [2.1, -3.7], [1.6, -4.1]])]),
  ];
};

/* ---------- sierra ---------- */

/** Maguey con su quiote: penca gris abajo y, una sola vez en la vida, el tallo con ramas de flor. */
export function maguey(x: number, y: number, k: number, flor = true): Layer[] {
  const m = mover(x, y, k), pisos = [[-6.2, 1.9], [-7, 1.7], [-7.8, 1.5], [-8.6, 1.2], [-9.3, 0.9]] as const;
  const ramas = pisos.flatMap(([v, l], i) => [-1, 1].map((d) => m([[0, v + (d > 0 ? 0.3 : 0), 0.18], [d * l * 0.7, v - 0.12, 0.14], [d * l, v - 0.5 - i * 0.03, 0.12]])));
  return [
    ...(flor ? [capa('Quiote', BARRO, [m([[0, 0, 0.5], [0, -5, 0.36], [0, -9.8, 0.16]]), ...ramas]), capa('Flor del maguey', GUALDA, [...pisos.flatMap(([v, l]) => [-1, 1].map((d) => [d * l, v - 0.6 + (d > 0 ? 0.3 : 0)] as const)), [0, -10] as const].flatMap(([u, v]) => [[-0.42, 0, 0.3], [0, -0.16, 0.36], [0.42, 0, 0.3], [0.02, 0.14, 0.3]].map(([a, b, c]) => punto(x + (u + a) * k, y + (v + b) * k, c * k))).join(''))] : []),
    capa('Maguey', PUYA, [-174, -156, -138, -120, -60, -42, -24, -6].map((g) => espada(x, y, g, 3.7 * k, 0.86 * k, Math.abs(g + 90) > 70 ? 0.5 * k : 0))), capa('Maguey, pencas de adelante', LUZ, [-146, -108, -90, -72, -34].map((g) => espada(x, y + 0.1 * k, g, 2.9 * k, 0.76 * k))),
  ];
}
/** Molle: copa ancha de la que cuelgan ramas finas con racimos rosados. */
export function molle(x: number, y: number, k: number): Layer[] {
  const m = mover(x, y, k), r = azar(31), cuelga = Array.from({ length: 22 }, (_, i) => { const u = -4.7 + i * 0.446 + (r() - 0.5) * 0.3, h = 1.4 + r() * 2.1 - Math.abs(u) * 0.1, v = -4.9 + Math.abs(u) * 0.16; return [u, v, h] as const; });
  return [
    capa('Molle, tronco', MADERA, [m([[0, 0.3, 1.5], [-0.3, -1.6, 1], [0.3, -3.6, 0.9], [-0.6, -6, 0.5]]), m([[0.2, -3, 0.7], [2, -5.4, 0.4]]), m([[-0.2, -2.8, 0.6], [-2.3, -5.2, 0.4]])]),
    capa('Molle', VERDE, follaje(x, y - 6 * k, 5 * k, 2.4 * k, 23)), capa('Molle, ramas que cuelgan', VERDE, cuelga.map(([u, v, h]) => m([[u * 0.9, v - 1.6, 0.4], [u, v, 0.56], [u + 0.1, v + h * 0.5, 0.42], [u - 0.1, v + h, 0.04]]))),
    capa('Molle, luz', LUZ, follaje(x, y - 6.2 * k, 5 * k, 2.4 * k, 29, true)), capa('Molle, frutos', ROSA, cuelga.filter((_, i) => i % 4 === 1).flatMap(([u, v, h]) => [0, 1, 2, 3].map((j) => punto(x + (u + (j % 2 ? 0.16 : -0.16)) * k, y + (v + h * 0.55 + j * 0.24) * k, 0.2 * k))).join('')),
  ];
}
/** Cantuta: arbusto de hojas chicas con flores en tubo, rojas y de garganta amarilla, que cuelgan de las puntas. */
export function cantuta(x: number, y: number, k: number): Layer[] {
  const m = mover(x, y, k), varas = [[-2.6, 3.4], [-1.3, 4.6], [0.2, 5.2], [1.6, 4.3], [2.7, 3.1]] as const;
  const flor = varas.flatMap(([u, h]) => [[u - 0.5, -h + 0.2], [u + 0.45, -h + 0.5], [u * 0.8, -h + 1.5]] as const);
  return [
    capa('Cantuta, ramas', MADERA, varas.map(([u, h]) => m([[u * 0.1, 0, 0.3], [u * 0.6, -h * 0.5, 0.22], [u, -h, 0.12]]))),
    capa('Cantuta, hojas', VERDE, varas.flatMap(([u, h]) => [0.3, 0.45, 0.6, 0.75, 0.9, 1].flatMap((t) => [-1, 1].map((d) => espada(x + u * (0.1 + t * 0.9) * k, y - h * t * k, d > 0 ? -25 : -155, 0.95 * k, 0.4 * k, 0, 1))))),
    capa('Cantuta, flores', ROJA, flor.map(([u, v]) => m([[u, v - 0.1, 0.22], [u + 0.05, v + 0.7, 0.36], [u + 0.1, v + 1.3, 0.44], [u + 0.1, v + 1.6, 0.8]]))), capa('Cantuta, garganta', GUALDA, flor.map(([u, v]) => punto(x + (u + 0.1) * k, y + (v + 1.62) * k, 0.2 * k)).join('')),
  ];
}
/** Retama en flor. */
export const retama = (x: number, y: number, k: number, s = 3): Layer[] => {
  const r = azar(s), varas = Array.from({ length: 13 }, (_, i) => { const t = i / 6 - 1; return [t * 1.9 + (r() - 0.5) * 0.3, 2.6 + r() * 1.2 - Math.abs(t) * 0.9] as const; });
  return [
    capa('Retama', VERDE, varas.map(([u, h]) => rama([[x + u * 0.15 * k, y, 0.26 * k], [x + u * 0.6 * k, y - h * 0.6 * k, 0.22 * k], [x + u * k, y - h * k, 0.1 * k]]))),
    capa('Retama, flor', GUALDA, varas.flatMap(([u, h]) => [0.62, 0.78, 0.94, 1.06].map((t) => punto(x + u * (0.25 + t * 0.75) * k + (r() - 0.5) * 0.3 * k, y - h * t * k, (0.15 + r() * 0.09) * k))).join('')),
  ];
};
/** Puya de Raimondi: una bola de hojas con espinas y la vara de flores, tres veces más alta. `vara`: no, si todavía no floreció. */
export function puya(x: number, y: number, k: number, vara = true): Layer[] {
  const r = azar(11), cy = y - 2 * k, hoja = (g: number, l: number) => espada(x, cy, g, l * k, 0.42 * k);
  const flores = Array.from({ length: 34 }, (_, i) => { const t = i / 33, a = 0.92 * Math.sin(Math.PI * (0.16 + 0.8 * t)) ** 0.8; return [0, 1, 2].map((j) => punto(x + (j - 1 + (i % 2 ? 0.25 : -0.25)) * a * 0.72 * k, y - (4 + t * 7.6) * k, 0.19 * k)).join(''); });
  return [
    ...(vara ? [capa('Vara de la puya', PUYA, [rama([[x, y - 2 * k, 1 * k], [x, y - 4 * k, 1.5 * k], [x, y - 6.4 * k, 1.9 * k], [x, y - 9.4 * k, 1.4 * k], [x, y - 11.4 * k, 0.7 * k], [x, y - 12.3 * k, 0.12 * k]])]), capa('Flores de la puya', LANA, flores.join(''))] : []),
    capa('Puya, hojas secas', BARRO, Array.from({ length: 15 }, (_, i) => hoja(8 + i * 11.8, 2 + r() * 0.4))),
    capa('Puya', MONTE, Array.from({ length: 27 }, (_, i) => hoja(-200 + i * 8.5 + r() * 4, 2.8 + r() * 0.5))), capa('Puya, hojas al sol', PUYA, Array.from({ length: 19 }, (_, i) => hoja(-184 + i * 10 + r() * 4, 2 + r() * 0.5))),
  ];
}
/** Queñual: varios troncos rojizos y torcidos, con la corteza en láminas, y hojas en manojos. */
export function quenual(x: number, y: number, k: number, s: 1 | -1 = 1): Layer[] {
  const m = mover(x, y, k, s), copas = [[-4.1, -5.8, 2.4, 1.3, 3], [-1.2, -8.3, 2.7, 1.5, 5], [2, -7.3, 2.5, 1.4, 7], [4.5, -5.2, 2, 1.1, 9], [0.4, -6, 1.8, 0.9, 11]] as const, c = (luz: boolean) => copas.map(([u, v, a, b, e]) => follaje(x + u * k * s, y + v * k, a * k, b * k, e + (luz ? 20 : 0), luz)).join('');
  return [
    capa('Queñual, troncos', ROJA, [
      m([[0.1, 0.3, 1.9], [-0.3, -1, 1.3], [0.4, -2.3, 1.1], [-0.5, -3.8, 0.9], [-0.3, -5.6, 0.7], [-1.3, -7.8, 0.4]]), m([[-0.3, -1.1, 1], [-1.8, -2, 0.8], [-2.3, -3.6, 0.65], [-3.6, -4.4, 0.5], [-4.1, -5.8, 0.3]]),
      m([[0.3, -2, 0.9], [1.8, -3, 0.75], [1.6, -4.7, 0.6], [2.5, -6, 0.45], [2.1, -7.3, 0.3]]), m([[1.8, -3.1, 0.6], [3.4, -3.5, 0.5], [4.5, -5.2, 0.3]]),
    ]),
    capa('Queñual, corteza', BARRO, [m([[0.5, 0, 0.1], [0.1, -1, 0.3], [0.7, -2.1, 0.08]]), m([[-1.9, -2.1, 0.06], [-2.4, -3.2, 0.24], [-3.2, -4.2, 0.06]]), m([[1.9, -3.2, 0.06], [1.8, -4.4, 0.2], [2.5, -5.6, 0.05]])]),
    capa('Queñual, hojas', MONTE, c(false)), capa('Queñual, luz', LUZ, c(true)),
  ];
}
/** Cojines de bofedal: lomos verdes y redondos, pegados unos a otros, con pozas entre ellos. */
export const cojines = (xs: readonly (readonly [x: number, y: number, w: number])[]): Layer[] => [
  capa('Cojines del bofedal', VERDE, xs.map(([x, y, w]) => suave([[x - w, y + w * 0.14], [x - w * 0.82, y - w * 0.22], [x - w * 0.2, y - w * 0.4], [x + w * 0.5, y - w * 0.34], [x + w * 0.96, y - w * 0.02], [x + w * 0.6, y + w * 0.2], [x - w * 0.4, y + w * 0.24]]))),
  capa('Cojines, luz', LUZ, xs.map(([x, y, w]) => suave([[x - w * 0.66, y - w * 0.16], [x - w * 0.16, y - w * 0.33], [x + w * 0.4, y - w * 0.26], [x + w * 0.1, y - w * 0.12], [x - w * 0.3, y - w * 0.08]]))),
];
/** Totora: varas derechas y lisas, con la espiga colgando cerca de la punta. */
export function totora(x: number, y: number, k: number, s = 3, ancho = 4): Layer[] {
  const r = azar(s), varas = Array.from({ length: Math.round(ancho * 5) }, () => [(r() - 0.5) * ancho, 4.4 + r() * 3.4, (r() - 0.5) * 0.9] as const);
  return [
    capa('Totora', TOTORA, varas.map(([u, h, d]) => rama([[x + u * k, y, 0.3 * k], [x + (u + d * 0.3) * k, y - h * 0.6 * k, 0.26 * k], [x + (u + d) * k, y - h * k, 0.06 * k]]))),
    capa('Espigas de la totora', MADERA, varas.filter((_, i) => i % 3 === 0).map(([u, h, d]) => rama([[x + (u + d * 0.8) * k, y - h * 0.92 * k, 0.1 * k], [x + (u + d * 0.8 + 0.2) * k, y - (h * 0.92 - 0.35) * k, 0.26 * k], [x + (u + d * 0.8 + 0.3) * k, y - (h * 0.92 - 0.9) * k, 0.06 * k]]))),
  ];
}
/** Balsa de totora: dos rollos atados, con la proa y la popa hacia arriba. */
export const balsa = (x: number, y: number, k: number): Layer[] => {
  const p = puesto(x, y, k);
  return [
    capa('Balsa de totora', PAJA, [p(suave([[-5.6, -2.6], [-4.4, -1.5], [-2, -0.8], [1.6, -0.8], [4.2, -1.5], [5.6, -2.9], [5, -0.9], [2.8, 0.35], [-2.8, 0.35], [-5, -0.8]]))]),
    capa('Amarres de la balsa', MADERA, [[-4.6, -1.7, 0.5], [-3.2, -1.1, 1.1], [-1.5, -0.8, 1.15], [0.3, -0.8, 1.15], [2.1, -0.85, 1.15], [3.7, -1.3, 1.1], [4.9, -2, 0.7]].map(([u, v, h]) => p(caja(u, v, 0.18, h)))),
  ];
};

/* ---------- selva ---------- */

/** Cetico: tronco claro con anillos, pocas ramas y hojas grandes como manos abiertas. */
export function cetico(x: number, y: number, k: number, s: 1 | -1 = 1): Layer[] {
  const m = mover(x, y, k, s), puntas = [[-3.3, -7.6, 1.8], [-1.3, -10.4, 2], [1.4, -9.6, 1.9], [3.5, -7, 1.7]] as const, r = azar(17);
  const mano = (u: number, v: number, l: number, baja: number) => Array.from({ length: 8 }, (_, i) => { const g = -194 + i * 29.7 + r() * 6, a = (g * Math.PI) / 180; return m([[u, v, 0.1], [u + Math.cos(a) * l * 0.62, v + Math.sin(a) * l * 0.5 + baja * 0.3, 0.44], [u + Math.cos(a) * l * 1.12, v + Math.sin(a) * l * 0.86 + baja, 0.04]]); });
  const troncos: Eje[] = [[[0, 0.3, 0.8], [0, -3, 0.62], [-0.1, -6, 0.54], [-1.3, -10.2, 0.34]], [[0, -4.4, 0.5], [-2, -5.6, 0.42], [-3.3, -7.5, 0.3]], [[-0.1, -5.6, 0.46], [1, -7, 0.4], [1.4, -9.4, 0.28]], [[0, -3.8, 0.46], [2.4, -4.8, 0.4], [3.5, -6.8, 0.28]]];
  return [
    capa('Cetico, tronco', LANA, troncos.map(m)), capa('Cetico, anillos', BARRO, [-0.8, -1.7, -2.6, -3.5, -4.8, -5.6].map((v) => m([[-0.3, v, 0.12], [0.3, v + 0.05, 0.12]]))),
    capa('Cetico, hojas', MONTE, puntas.flatMap(([u, v, l]) => mano(u, v + 0.35, l * 1.12, 0.7))), capa('Cetico, hojas al sol', LUZ, puntas.flatMap(([u, v, l]) => mano(u, v, l * 0.92, 0.3))),
  ];
}
/** Aguaje: tronco liso, copa redonda de abanicos, una falda de hojas secas y los racimos rojos. */
export function aguaje(x: number, y: number, k: number, s = 13): Layer[] {
  const r = azar(s), cy = y - 10.4 * k, m = mover(x, y, k);
  const abanico = (g: number, l: number): Pt[][] => {
    const a = (g * Math.PI) / 180, px = x + Math.cos(a) * l * 0.4 * k, py = cy + Math.sin(a) * l * 0.4 * k;
    return [rama([[x, cy, 0.26 * k], [px, py, 0.16 * k]]), ...Array.from({ length: 9 }, (_, i) => espada(px, py, g - 84 + i * 21, l * (0.54 + 0.1 * Math.sin((i / 8) * Math.PI)) * k, 0.42 * k, 0.34 * k, 1))];
  };
  return [
    capa('Aguaje, tronco', LANA, [m([[0, 0.3, 0.86], [0.1, -5, 0.7], [0, -10.4, 0.66]])]), capa('Aguaje, hojas secas', BARRO, [60, 78, 96, 114, 128].map((g) => espada(x, cy, g, (2.4 + r() * 0.8) * k, 0.6 * k))),
    capa('Aguaje', MONTE, [-196, -160, -20, 16, -128, -52].flatMap((g) => abanico(g + r() * 8 - 4, 3.6))), capa('Aguaje, hojas al sol', VERDE, [-176, -142, -108, -74, -38, -4].flatMap((g) => abanico(g + r() * 8 - 4, 2.9))),
    capa('Aguaje, frutos', ROJA, [-0.9, 0.8].flatMap((d) => Array.from({ length: 11 }, (_, i) => punto(x + (d + ((i % 3) - 1) * 0.28) * k, cy + (0.9 + i * 0.16) * k, 0.23 * k))).join('')),
  ];
}
/** Gallito de las rocas (tunki): anaranjado, la cresta en medio disco que tapa el pico, y el ala gris y negra. */
export const tunki = (x: number, y: number, k: number, s: 1 | -1 = 1): Layer[] => {
  const e = (p: readonly Pt[], q = 6) => suave(p, q).map(([u, v]): Pt => [x + u * k * s, y + v * k]);
  return [
    capa('Rama del gallito', MADERA, [e([[-4.6, 0.5], [-1.6, 0], [2, 0.1], [5, -0.5], [5, -0.1], [2, 0.6], [-1.6, 0.5], [-4.6, 0.8]])]),
    capa('Cola del gallito', tierra, [e([[-1.7, -1.7], [-0.7, -1.3], [-1.3, 0.6], [-1.7, 1.7], [-2.5, 1.6], [-2.3, 0.2]])]),
    capa('Pico del gallito', GUALDA, [e([[2.4, -4], [3.5, -3.7], [3.2, -3.3], [2.2, -3.3]], 3)]),
    capa('Gallito de las rocas', OXIDO, [e([[-1.7, -1.2], [-1.5, -2.7], [-0.5, -3.7], [0.5, -4], [1.9, -3.2], [2, -2], [1.4, -0.7], [0.4, -0.1], [-0.8, -0.2]])]),
    capa('Cresta del gallito', OXIDO, [e([[-0.2, -3.4], [-0.5, -4.7], [0.1, -6], [1.4, -6.7], [2.7, -6.3], [3.5, -5.1], [3.4, -4], [2.6, -3.5], [1.6, -3]])]), capa('Borde de la cresta', ROJA, [mover(x, y, k, s)([[-0.1, -4.4, 0.04], [0.35, -5.6, 0.16], [1.4, -6.25, 0.18], [2.5, -5.9, 0.16], [3.1, -4.9, 0.04]])]),
    capa('Ala del gallito', tierra, [e([[-1, -2.9], [0.1, -3], [0.5, -2.1], [-0.1, -1.1], [-1.3, -0.4], [-2, 0.2], [-1.9, -1]])]), capa('Ala gris del gallito', LANA, [e([[-1, -2], [-0.1, -2.1], [0, -1.5], [-0.9, -0.9], [-1.5, -0.6]])]),
    capa('Ojo del gallito', claro, punto(x + 1.7 * k * s, y - 4.3 * k, 0.3 * k)), capa('Pupila del gallito', tierra, punto(x + 1.75 * k * s, y - 4.3 * k, 0.15 * k)), capa('Patas del gallito', GUALDA, [caja(x + 0.1 * k * s, y - 0.3 * k, 0.2 * k, 0.55 * k), caja(x + 0.7 * k * s, y - 0.4 * k, 0.2 * k, 0.55 * k)]),
  ];
};
/** Hojas de plátano silvestre (Heliconia): remos anchos y la flor roja en zigzag. */
export const heliconia = (x: number, y: number, k: number): Layer[] => {
  const p = (g: number, l: number) => { const a = (g * Math.PI) / 180, c = Math.cos(a), s = Math.sin(a); return rama(fino([[x, y, 0.22 * k], [x + c * l * 0.28 * k, y + s * l * 0.28 * k, 0.3 * k], [x + c * l * 0.45 * k, y + s * l * 0.45 * k, 1 * k], [x + c * l * 0.7 * k, y + s * l * 0.7 * k, 1.25 * k], [x + c * l * 0.9 * k, y + (s * l * 0.9 + 0.2) * k, 0.7 * k], [x + c * l * k, y + (s * l + 0.4) * k, 0.04 * k]])); };
  return [capa('Heliconia, hojas', VERDE, [-150, -122, -58, -28].map((g, i) => p(g, i % 2 ? 5 : 4))), capa('Heliconia', ROJA, [rama([[x, y, 0.2 * k], [x + 0.1 * k, y - 4.4 * k, 0.2 * k]]), ...[-2.2, -2.9, -3.6, -4.3].map((v, i) => espada(x + 0.1 * k, y + v * k, i % 2 ? -28 : -152, 1.2 * k, 0.5 * k))])];
};
/** Hojas redondas de la victoria amazónica, con su borde. */
export const victorias = (xs: readonly (readonly [number, number, number])[]): Layer[] => {
  const o = (x: number, y: number, w: number) => `M${n(x - w)} ${n(y)}a${n(w)} ${n(w * 0.3)} 0 1 1 ${n(2 * w)} 0a${n(w)} ${n(w * 0.3)} 0 1 1 ${n(-2 * w)} 0Z`;
  return [capa('Victoria, borde', MONTE, xs.map(([x, y, w]) => o(x, y + w * 0.08, w)).join('')), capa('Victoria amazónica', LUZ, xs.map(([x, y, w]) => o(x, y, w * 0.9)).join(''))];
};
