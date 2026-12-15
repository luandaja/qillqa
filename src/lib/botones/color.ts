// Colores en hex (#rgb o #rrggbb): lectura, mezcla y luminancia. Una sola fuente para motor, marcos, recolor y UI.

/** #rgb → #rrggbb en minúsculas (y recorta el alfa si viene #rrggbbaa). */
export const norm = (c: string) => {
  const x = c.trim().toLowerCase();
  return /^#[0-9a-f]{3}$/.test(x) ? '#' + x.slice(1).replace(/./g, (d) => d + d) : x.slice(0, 7);
};
export const isHex = (c: unknown): c is string => typeof c === 'string' && /^#[0-9a-f]{3}([0-9a-f]{3})?/i.test(c);

export const hex = (c: string): [number, number, number] => {
  const v = parseInt(norm(c).slice(1), 16);
  return [(v >> 16) & 255, (v >> 8) & 255, v & 255];
};

/** Mezcla dos colores: k = 0 da c1, k = 1 da c2. */
export const mix = (c1: string, c2: string, k: number) => {
  const A = hex(c1), B = hex(c2);
  return '#' + A.map((v, i) => Math.round(Math.max(0, Math.min(255, v + (B[i] - v) * k))).toString(16).padStart(2, '0')).join('');
};

/** Brillo percibido 0–255 (rápido; para decidir texto claro u oscuro). */
export const luma = (c: string) => { const [r, g, b] = hex(c); return 0.299 * r + 0.587 * g + 0.114 * b; };

/** Luminancia relativa (WCAG), 0–1. */
export function luminance(c: string) {
  const ch = hex(c).map((x) => {
    const s = x / 255;
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * ch[0] + 0.7152 * ch[1] + 0.0722 * ch[2];
}

/** Contraste entre dos colores (WCAG): 1 = iguales, 21 = blanco y negro. */
export const contrast = (a: string, b: string) => {
  const [x, y] = [luminance(a), luminance(b)].sort((p, q) => q - p);
  return (x + 0.05) / (y + 0.05);
};

/* ---------- espacios parejos para el ojo: medir y mover colores sin sorpresas ---------- */

type Triple = [number, number, number];
const toLinear = (v: number) => { const s = v / 255; return s <= 0.04045 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4; };
const fromLinear = (v: number) => 255 * (v <= 0.0031308 ? v * 12.92 : 1.055 * v ** (1 / 2.4) - 0.055);
const DEG = 180 / Math.PI;
/** Grados entre 0 y 360. */
export const turn = (h: number) => ((h % 360) + 360) % 360;

/** CIELAB (D65). */
export function lab(c: string): Triple {
  const [r, g, b] = hex(c).map(toLinear);
  const f = (t: number) => (t > 216 / 24389 ? Math.cbrt(t) : ((24389 / 27) * t + 16) / 116);
  const x = f((0.4124564 * r + 0.3575761 * g + 0.1804375 * b) / 0.95047);
  const y = f(0.2126729 * r + 0.7151522 * g + 0.072175 * b);
  const z = f((0.0193339 * r + 0.119192 * g + 0.9503041 * b) / 1.08883);
  return [116 * y - 16, 500 * (x - y), 200 * (y - z)];
}

/** Cuánto se distinguen dos colores (CIEDE2000): menos de 3 casi no se nota; desde 12 son claramente otros. */
export function deltaE(c1: string, c2: string) {
  const [L1, a1, b1] = lab(c1), [L2, a2, b2] = lab(c2);
  const Cm = (Math.hypot(a1, b1) + Math.hypot(a2, b2)) / 2;
  const G = 0.5 * (1 - Math.sqrt(Cm ** 7 / (Cm ** 7 + 25 ** 7)));
  const p1 = a1 * (1 + G), p2 = a2 * (1 + G), C1 = Math.hypot(p1, b1), C2 = Math.hypot(p2, b2);
  const h1 = C1 ? turn(Math.atan2(b1, p1) * DEG) : 0, h2 = C2 ? turn(Math.atan2(b2, p2) * DEG) : 0;
  const both = C1 * C2 !== 0;
  let dh = both ? h2 - h1 : 0;
  if (dh > 180) dh -= 360; else if (dh < -180) dh += 360;
  const dL = L2 - L1, dC = C2 - C1, dH = 2 * Math.sqrt(C1 * C2) * Math.sin(dh / 2 / DEG);
  const Lm = (L1 + L2) / 2, Cp = (C1 + C2) / 2;
  let hm = h1 + h2;
  if (both) { if (Math.abs(h1 - h2) > 180) hm += hm < 360 ? 360 : -360; hm /= 2; }
  const cos = (d: number) => Math.cos(d / DEG);
  const T = 1 - 0.17 * cos(hm - 30) + 0.24 * cos(2 * hm) + 0.32 * cos(3 * hm + 6) - 0.2 * cos(4 * hm - 63);
  const Rt = -Math.sin((60 / DEG) * Math.exp(-(((hm - 275) / 25) ** 2))) * 2 * Math.sqrt(Cp ** 7 / (Cp ** 7 + 25 ** 7));
  const Sl = 1 + (0.015 * (Lm - 50) ** 2) / Math.sqrt(20 + (Lm - 50) ** 2), Sc = 1 + 0.045 * Cp, Sh = 1 + 0.015 * Cp * T;
  return Math.sqrt((dL / Sl) ** 2 + (dC / Sc) ** 2 + (dH / Sh) ** 2 + Rt * (dC / Sc) * (dH / Sh));
}

/** Claridad 0–1, croma (0 = gris, ~0,3 = lo más vivo) y tono en grados. Girar el tono no cambia la claridad. */
export interface Oklch { l: number; c: number; h: number }

export function oklch(color: string): Oklch {
  const [r, g, b] = hex(color).map(toLinear);
  const L = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
  const M = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
  const S = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  const A = 1.9779984951 * L - 2.428592205 * M + 0.4505937099 * S, B = 0.0259040371 * L + 0.7827717662 * M - 0.808675766 * S;
  return { l: 0.2104542553 * L + 0.793617785 * M - 0.0040720468 * S, c: Math.hypot(A, B), h: turn(Math.atan2(B, A) * DEG) };
}

function linearOf({ l, c, h }: Oklch): Triple {
  const A = c * Math.cos(h / DEG), B = c * Math.sin(h / DEG);
  const L = (l + 0.3963377774 * A + 0.2158037573 * B) ** 3, M = (l - 0.1055613458 * A - 0.0638541728 * B) ** 3, S = (l - 0.0894841775 * A - 1.291485548 * B) ** 3;
  return [4.0767416621 * L - 3.3077115913 * M + 0.2309699292 * S, -1.2684380046 * L + 2.6097574011 * M - 0.3413193965 * S, -0.0041960863 * L - 0.7034186147 * M + 1.707614701 * S];
}
const inScreen = (o: Oklch) => linearOf(o).every((v) => v > -0.0005 && v < 1.0005);

/** A hex. Si la pantalla no llega a ese color, baja el croma hasta que exista (mismo tono y claridad). */
export function fromOklch(o: Oklch) {
  let c = o.c;
  if (!inScreen(o)) {
    let lo = 0;
    for (let i = 0; i < 18; i++) { const m = (lo + c) / 2; if (inScreen({ ...o, c: m })) lo = m; else c = m; }
    c = lo;
  }
  return '#' + linearOf({ ...o, c }).map((v) => Math.round(Math.max(0, Math.min(255, fromLinear(Math.max(0, v))))).toString(16).padStart(2, '0')).join('');
}
