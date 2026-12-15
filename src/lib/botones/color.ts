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
