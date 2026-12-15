// Armonía: arma paletas de cinco colores que combinan, desde un color o desde códigos hex pegados, y dice qué
// colores van con una paleta. Toda paleta sale con 1 oscuro, 3 medios y 1 claro, ordenados de oscuro a claro.
import { contrast, deltaE, fromOklch, isHex, lab, luminance, norm, oklch, turn } from './color';

interface Rules { darkMax: number; lightMin: number; ends: number; apart: number; ink: number; midL: number }
/** Lo que cumplen las paletas de fábrica para leerse, distinguirse e imprimirse bien. */
export const RULES: Rules = { darkMax: 0.08, lightMin: 0.7, ends: 7, apart: 12, ink: 3, midL: 35 };
/** Lo mínimo para una paleta propia: se respetan los códigos que alguien trae mientras se puedan leer y distinguir. */
export const OWN_RULES: Rules = { darkMax: 0.14, lightMin: 0.45, ends: 4.5, apart: 8, ink: 3, midL: 0 };
const byLight = (cs: string[]) => [...cs].sort((a, b) => luminance(a) - luminance(b));
const inkContrast = (m: string, dark: string, light: string) => Math.max(contrast(m, dark), contrast(m, light));

/** Por qué un color se apaga al imprimir en casa (gama CMYK aproximada), o nada si sale bien. */
export function dull(color: string): string | undefined {
  const [L, a, b] = lab(color), C = Math.hypot(a, b), H = turn((Math.atan2(b, a) * 180) / Math.PI);
  if (H >= 125 && H < 200 && C > 62) return 'verde de pantalla';
  if (H >= 200 && H < 250 && C > 50) return 'cian de pantalla';
  if (H >= 250 && H < 320 && C > 60) return 'azul o violeta de pantalla';
  if (H >= 170 && H < 260 && L > 75 && C > 32) return 'cian claro brillante';
}

/** Las reglas que no cumple una paleta de cinco, en palabras. Lo que se apaga al imprimir lo dice `dull`. */
export function faults(colors: string[], rules = RULES): string[] {
  const [dark, m1, m2, m3, light] = byLight(colors), mids = [m1, m2, m3], out: string[] = [];
  if (luminance(dark) > rules.darkMax) out.push(`falta un color oscuro (${dark})`);
  if (luminance(light) < rules.lightMin) out.push(`falta un color claro (${light})`);
  if (contrast(dark, light) < rules.ends) out.push('poco contraste entre el oscuro y el claro');
  for (const [x, y] of [[m1, m2], [m1, m3], [m2, m3]]) if (deltaE(x, y) < rules.apart) out.push(`${x} y ${y} se confunden`);
  // un medio casi igual a una punta no suma nada
  for (const m of mids) for (const end of [dark, light]) if (deltaE(m, end) < 5) out.push(`${m} y ${end} se confunden`);
  for (const m of mids) {
    if (inkContrast(m, dark, light) < rules.ink) out.push(`sobre ${m} no se lee ni el oscuro ni el claro`);
    if (lab(m)[0] < rules.midL) out.push(`${m} es muy oscuro: impreso se confunde con el negro`);
  }
  return out;
}

/* ---------- tonos que combinan ---------- */

/**
 * Formas del círculo cromático donde los tonos combinan (Matsuda; Cohen-Or, «Color Harmonization»): cada tramo es
 * [centro, medio ancho] en grados. Vecinos, en L, opuestos, vecinos con su opuesto, dos grupos opuestos, tríada y cuadrado.
 */
const WHEELS: [center: number, half: number][][] = [
  [[0, 47]], [[0, 9], [90, 40]], [[0, 9], [270, 40]], [[0, 9], [180, 9]], [[0, 47], [180, 9]],
  [[0, 15], [120, 15], [240, 15]], [[0, 47], [180, 47]], [[0, 12], [90, 12], [180, 12], [270, 12]],
];
/** Con menos croma es un gris: combina con todo. */
const GREY = 0.035;
/** Un giro menor que esto no se nota. */
const SLACK = 6;
const gap = (a: number, b: number) => turn(b - a + 180) - 180;

/** Cuánto hay que girar cada tono (con signo) para que entre en la rueda puesta en `rot`. */
const turnsTo = (hues: number[], wheel: [number, number][], rot: number) => hues.map((h) => wheel.map(([c, half]) => {
  const d = gap(h, c + rot);
  return Math.abs(d) <= half ? 0 : d - Math.sign(d) * half;
}).reduce((a, b) => (Math.abs(b) < Math.abs(a) ? b : a)));

/** El giro más chico que hace combinar los colores: 0 para los que ya están bien. */
function turnsFor(colors: string[]): number[] {
  const all = colors.map(oklch), vivid = all.map((o, i) => ({ ...o, i })).filter((o) => o.c > GREY);
  const out = colors.map(() => 0);
  if (vivid.length < 2) return out;
  let best = Infinity, pick: number[] = [];
  for (const wheel of WHEELS) for (let rot = 0; rot < 360; rot += 2) {
    const t = turnsTo(vivid.map((o) => o.h), wheel, rot), cost = t.reduce((s, d, i) => s + vivid[i].c * d * d, 0);
    if (cost < best - 1e-9) { best = cost; pick = t; }
  }
  if (Math.max(...pick.map(Math.abs)) > SLACK) vivid.forEach((o, i) => (out[o.i] = pick[i]));
  return out;
}
/** ¿Los tonos combinan entre sí? */
export const inTune = (colors: string[]) => turnsFor(colors).every((t) => t === 0);

/** Tonos que van con la paleta: los suyos y sus vecinos, y los opuestos a sus medios. */
function zonesOf(palette: string[]): [number, number][] {
  const vivid = palette.map(oklch).filter((o) => o.c > GREY);
  return vivid.flatMap((o) => [[o.h, 25], [turn(o.h + 180), 12]] as [number, number][]);
}
/** El mismo color, girado lo justo para que vaya con la paleta. Si ya va, lo devuelve igual. */
export function tuneTo(color: string, palette: string[]): string {
  const o = oklch(color), zones = zonesOf(palette);
  if (o.c <= GREY || palette.some((p) => norm(p) === norm(color))) return norm(color);
  // una paleta de grises: un solo color vivo no choca con nada
  if (!zones.length) return norm(color);
  const [t] = turnsTo([o.h], zones, 0);
  return Math.abs(t) <= SLACK ? norm(color) : fromOklch({ ...o, h: turn(o.h + t) });
}

/** Blanco, negro y un tono claro y otro profundo de cada medio: siempre combinan con la paleta. */
export function relatives(palette: string[]): string[] {
  const mids = byLight(palette).slice(1, -1).map(oklch);
  const tones = [...mids.map((o) => fromOklch({ ...o, l: 0.88, c: Math.min(o.c * 0.5, 0.08) })), ...mids.map((o) => fromOklch({ ...o, l: 0.38, c: Math.min(o.c * 0.75, 0.11) }))];
  const out: string[] = [];
  for (const c of ['#ffffff', '#161616', ...tones]) if (![...palette, ...out].some((x) => deltaE(x, c) < 4)) out.push(c);
  return out;
}

/** La tinta de la paleta que mejor se lee sobre `ground`; si ninguna alcanza, blanco o negro. */
export function inkFrom(palette: string[], ground: string) {
  const best = [...palette].sort((a, b) => contrast(b, ground) - contrast(a, ground))[0];
  if (contrast(best, ground) >= 4.5) return norm(best);
  return contrast('#ffffff', ground) > contrast('#161616', ground) ? '#ffffff' : '#161616';
}

/** Ocho maneras de repartir la paleta en base, motivo y dos acentos, con el motivo siempre visible sobre la base. */
export function combos(palette: string[]) {
  const [k, m1, m2, m3, w] = byLight(palette).map(norm);
  const over = (m: string) => (contrast(m, w) >= contrast(m, k) ? [w, k] : [k, w]);
  const on = (id: string, label: string, a: string, [b, d]: string[], c: string) => ({ id, label, a, b, c, d });
  // el medio que más se separa de cada extremo
  const far = (from: string, ms: string[]) => [...ms].sort((x, y) => contrast(y, from) - contrast(x, from));
  const [k1, k2] = far(k, [m1, m2, m3]), [w1, w2] = far(w, [m1, m2, m3]);
  return [
    on('oscuro', 'Oscuro', k, [w, m1], m3), on('claro', 'Claro', w, [k, m2], m1),
    on('tono-1', 'Tono 1', m1, over(m1), m3), on('tono-2', 'Tono 2', m2, over(m2), m1), on('tono-3', 'Tono 3', m3, over(m3), m1),
    on('noche', 'Noche', k, [k1, w], k2), on('papel', 'Papel', w, [w1, k], w2), on('suave', 'Suave', w, contrast(w2, w) >= 1.5 ? [w2, w1] : [w1, w2], k),
  ];
}

/* ---------- armar una paleta ---------- */

/** El medio, corregido lo justo para que se lea y se distinga. */
function fixMid(color: string, dark: string, light: string, others: string[]) {
  const o = oklch(color);
  const good = (c: string) => inkContrast(c, dark, light) >= OWN_RULES.ink && others.every((x) => deltaE(x, c) >= OWN_RULES.apart) && deltaE(c, light) >= 5 && deltaE(c, dark) >= 5;
  if (good(norm(color))) return norm(color);
  // el cambio de claridad más chico que lo arregla
  for (let d = 1; d <= 60; d++) for (const l of [o.l + d / 100, o.l - d / 100]) {
    const c = fromOklch({ ...o, l });
    if (l > 0.3 && l < 0.95 && good(c)) return c;
  }
  return norm(color);
}
/** Un amarillo o un ocre oscuro es un verde sucio: esos tonos se usan claros. */
const clean = (h: number, l: number) => (h > 70 && h < 125 ? Math.max(l, 0.78) : h >= 50 && h <= 70 ? Math.max(l, 0.64) : l);
/** Un medio nuevo para una paleta incompleta: el que más se distingue sin salirse de la armonía. */
function newMid(have: string[], dark: string, light: string, mids: string[]) {
  const vivid = have.map(oklch).filter((o) => o.c > GREY).sort((a, b) => b.c - a.c);
  const h = vivid[0]?.h ?? 45, c = vivid.length ? Math.min(0.16, Math.max(0.07, vivid.reduce((s, o) => s + o.c, 0) / vivid.length)) : 0;
  let best = '', score = -Infinity;
  // primero los vecinos: un opuesto entra solo si se distingue bastante más
  [0, 30, -30, 180, 150, 210].forEach((d, i) => [0.5, 0.58, 0.68, 0.78, 0.86].forEach((l) => {
    const hue = turn(h + d);
    if (c && clean(hue, l) !== l) return;
    const x = fromOklch({ l, c: l > 0.8 ? c * 0.75 : c, h: hue });
    if (dull(x) || lab(x)[0] < RULES.midL || inkContrast(x, dark, light) < RULES.ink || !inTune([...have, x])) return;
    const near = Math.min(...[dark, light, ...mids].map((y) => deltaE(x, y)));
    const worth = Math.min(near, 26) - i * 1.5;
    if (near >= OWN_RULES.apart && worth > score) { best = x; score = worth; }
  }));
  return best || fixMid(fromOklch({ l: 0.6, c, h }), dark, light, mids);
}
const darken = (c: string) => { const o = oklch(c); return fromOklch({ l: 0.23, c: Math.min(o.c * 0.5, 0.055), h: o.h }); };
const lighten = (c: string) => { const o = oklch(c); return fromOklch({ l: 0.965, c: Math.min(o.c * 0.3, 0.025), h: o.h }); };

export interface Built {
  /** Cinco colores, de oscuro a claro. */
  colors: string[];
  /** Los que cambiaron para combinar o para leerse. */
  changed: { from: string; to: string }[];
  /** Los que se agregaron para llegar a cinco. */
  added: string[];
  /** Los que sobraron: una paleta lleva cinco. */
  dropped: string[];
}

/**
 * Una paleta de cinco a partir de los colores dados. Los que ya combinan quedan tal cual; `exact` no toca ninguno
 * (solo completa los que faltan).
 */
export function build(input: string[], exact = false): Built {
  const given = [...new Set(input.filter(isHex).map(norm))];
  if (!given.length) given.push('#b3124c');
  let cs = byLight(given);
  // de más: se quedan las puntas, si son de verdad, y los que más se distinguen; el lugar de la que falte se guarda
  if (cs.length > 5) {
    const dark = luminance(cs[0]) <= RULES.darkMax, light = luminance(cs[cs.length - 1]) >= RULES.lightMin;
    const keep = [...(dark ? [cs[0]] : []), ...(light ? [cs[cs.length - 1]] : [])];
    if (!keep.length) keep.push([...cs].sort((a, b) => oklch(b).c - oklch(a).c)[0]);
    const rest = cs.filter((c) => !keep.includes(c)), room = exact ? 5 : 3 + Number(dark) + Number(light);
    while (keep.length < room) {
      const far = (c: string) => Math.min(...keep.map((k) => deltaE(k, c)));
      const next = rest.reduce((a, b) => (far(b) > far(a) ? b : a));
      keep.push(next); rest.splice(rest.indexOf(next), 1);
    }
    cs = byLight(keep);
  }
  const dropped = given.filter((c) => !cs.includes(c));
  const turns = exact ? [] : turnsFor(cs);
  const pool = cs.map((from, i) => ({ from, to: turns[i] ? fromOklch({ ...oklch(from), h: turn(oklch(from).h + turns[i]) }) : from }));
  // si hay que completar, las puntas son de verdad; con los cinco dados basta que se lean
  const ends = pool.length < 5 ? RULES : OWN_RULES;
  const isDark = (c: string) => luminance(c) <= ends.darkMax, isLight = (c: string) => luminance(c) >= ends.lightMin;
  let dark: (typeof pool)[number] | undefined, light: typeof dark;
  if (isDark(pool[0].to)) dark = pool.shift();
  if (pool.length && isLight(pool[pool.length - 1].to)) light = pool.pop();
  // cuatro o cinco medios: los de las puntas pasan a ser el oscuro y el claro
  if (!dark && pool.length > (light ? 3 : 4)) { dark = pool.shift()!; if (!exact) dark.to = darken(dark.to); }
  if (!light && pool.length > 3) { light = pool.pop()!; if (!exact) light.to = lighten(light.to); }
  if (!dark && pool.length > 3) { dark = pool.shift()!; if (!exact) dark.to = darken(dark.to); }
  if (!exact && dark && light) for (let i = 0; i < 30 && contrast(dark.to, light.to) < OWN_RULES.ends; i++) { const o = oklch(dark.to); dark.to = fromOklch({ ...o, l: o.l - 0.02 }); }
  const main = [...pool, ...(dark ? [dark] : []), ...(light ? [light] : [])].map((p) => p.to).sort((a, b) => oklch(b).c - oklch(a).c)[0];
  const added: string[] = [];
  const add = (c: string) => { added.push(c); return c; };
  const k = dark?.to ?? add(darken(main)), w = light?.to ?? add(lighten(main));
  const mids: string[] = [];
  for (const p of pool) { if (!exact) p.to = fixMid(p.to, k, w, mids); mids.push(p.to); }
  while (mids.length < 3) mids.push(add(newMid([k, w, ...mids], k, w, mids)));
  const changed = [...pool, dark, light].filter((p) => p && p.from !== p.to) as Built['changed'];
  return { colors: byLight([k, ...mids, w]), changed, added, dropped };
}

/* ---------- desde un color ---------- */

export const SCHEMES = {
  analoga: ['Vecinos', [0, -32, 32]], opuesta: ['Opuestos', [0, 180, 12]], dividida: ['Opuestos abiertos', [0, 152, 208]],
  triada: ['Tríada', [0, 120, 240]], tono: ['Un solo tono', [0, 0, 0]],
} as const;
export type SchemeId = keyof typeof SCHEMES;
/** Cuántas versiones distintas da cada forma de combinar. */
export const TAKES = 4;

/** Una paleta con tu color y los que combinan con él. `take` cambia las claridades. */
export function fromColor(color: string, scheme: SchemeId, take = 0): Built {
  const o = oklch(color), grey = o.c <= GREY;
  const c = grey ? (scheme === 'tono' ? 0.012 : 0.1) : Math.min(0.17, Math.max(0.07, o.c));
  const steps = [[0.5, 0.8], [0.8, 0.56], [0.66, 0.87], [0.87, 0.68]][take % TAKES];
  const [, turns] = SCHEMES[scheme];
  const mates = turns.slice(1).map((t, i) => {
    let l = steps[i];
    // que no repita la claridad del color elegido
    if (Math.abs(l - o.l) < 0.1) l = o.l > 0.65 ? l - 0.17 : l + 0.17;
    const h = turn((grey ? 45 : o.h) + t);
    if (c > GREY && scheme !== 'tono') l = clean(h, l);
    // lo que se apaga al imprimir se propone ya apagado, como va a salir
    let k = l > 0.8 ? c * 0.7 : c;
    while (k > 0.04 && dull(fromOklch({ l, c: k, h }))) k *= 0.92;
    return fromOklch({ l, c: k, h });
  });
  const built = build([color, ...mates]);
  return { ...built, changed: built.changed.filter((x) => x.from === norm(color)), added: [], dropped: [] };
}

/* ---------- leer códigos ---------- */

/**
 * Los colores que hay en un texto pegado: con # o sin él, separados por lo que sea, en CSS o en un enlace de Coolors.
 * Sin # solo valen los de seis cifras, que no se confunden con un número suelto.
 */
export function readHex(text: string): string[] {
  const found = text.matchAll(/#([0-9a-f]{8}|[0-9a-f]{6}|[0-9a-f]{3,4})(?![0-9a-z])|(?<![0-9a-z#&])([0-9a-f]{6})(?![0-9a-z])/gi);
  return [...new Set([...found].map(([, a, b]) => { const x = a ?? b; return norm(`#${x.length === 4 ? x.slice(0, 3) : x}`); }))];
}
