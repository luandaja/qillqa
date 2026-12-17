// Código QR (ISO/IEC 18004) en modo bytes y corrección M: de un texto a su cuadrícula, sin red ni dependencias.

/** Corrección M, por versión (1–40): bytes de corrección por bloque y cantidad de bloques. */
const EC = [10, 16, 26, 18, 24, 16, 18, 22, 22, 26, 30, 22, 22, 24, 24, 28, 28, 26, 26, 26, 26, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28];
const BLOCKS = [1, 1, 1, 2, 2, 4, 4, 4, 5, 5, 5, 8, 9, 9, 10, 10, 11, 13, 14, 16, 17, 17, 18, 20, 21, 23, 25, 26, 28, 29, 31, 33, 35, 37, 38, 40, 43, 45, 47, 49];
/** Módulos vacíos que pide la norma a cada lado. */
export const SILENCIO = 4;

/** Módulos de datos que caben: todos menos los de los dibujos fijos. */
function rawBits(v: number) {
  let n = (16 * v + 128) * v + 64;
  if (v >= 2) { const a = Math.floor(v / 7) + 2; n -= (25 * a - 10) * a - 55; if (v >= 7) n -= 36; }
  return n;
}
const dataBytes = (v: number) => Math.floor(rawBits(v) / 8) - EC[v - 1] * BLOCKS[v - 1];
/** Cuántos bytes de texto entran en cada versión. */
export const capacidad = (v: number) => dataBytes(v) - (v < 10 ? 2 : 3);

/* ---------- Reed–Solomon en GF(256) ---------- */

function mul(x: number, y: number) {
  let z = 0;
  for (let i = 7; i >= 0; i--) z = ((z << 1) ^ ((z >>> 7) * 0x11d)) ^ (((y >>> i) & 1) * x);
  return z & 255;
}
function divisor(degree: number) {
  const r = new Array<number>(degree).fill(0);
  r[degree - 1] = 1;
  for (let i = 0, root = 1; i < degree; i++, root = mul(root, 2)) for (let j = 0; j < degree; j++) r[j] = mul(r[j], root) ^ (r[j + 1] ?? 0);
  return r;
}
function remainder(data: number[], div: number[]) {
  const r = div.map(() => 0);
  for (const b of data) { const f = b ^ r.shift()!; r.push(0); div.forEach((c, i) => (r[i] ^= mul(c, f))); }
  return r;
}

/** Los bytes del mensaje con su corrección, ya intercalados por bloques. */
function codewords(text: Uint8Array, v: number) {
  const bits: number[] = [], put = (val: number, len: number) => { for (let i = len - 1; i >= 0; i--) bits.push((val >>> i) & 1); };
  put(4, 4); put(text.length, v < 10 ? 8 : 16);
  text.forEach((b) => put(b, 8));
  const room = dataBytes(v) * 8;
  put(0, Math.min(4, room - bits.length)); put(0, (8 - (bits.length % 8)) % 8);
  for (let pad = 0xec; bits.length < room; pad ^= 0xec ^ 0x11) put(pad, 8);
  const data = Array.from({ length: room / 8 }, (_, i) => bits.slice(i * 8, i * 8 + 8).reduce((s, b) => (s << 1) | b, 0));
  const n = BLOCKS[v - 1], ec = EC[v - 1], total = Math.floor(rawBits(v) / 8), short = n - (total % n), len = Math.floor(total / n) - ec, div = divisor(ec);
  const blocks: number[][] = [], fix: number[][] = [];
  for (let i = 0, at = 0; i < n; i++) { const b = data.slice(at, (at += len + (i < short ? 0 : 1))); blocks.push(b); fix.push(remainder(b, div)); }
  const out: number[] = [];
  for (let i = 0; i <= len; i++) for (const b of blocks) if (i < b.length) out.push(b[i]);
  for (let i = 0; i < ec; i++) for (const b of fix) out.push(b[i]);
  return out;
}

/* ---------- la cuadrícula ---------- */

export const MASCARAS: ((x: number, y: number) => boolean)[] = [
  (x, y) => (x + y) % 2 === 0, (_x, y) => y % 2 === 0, (x) => x % 3 === 0, (x, y) => (x + y) % 3 === 0,
  (x, y) => (Math.floor(x / 3) + Math.floor(y / 2)) % 2 === 0, (x, y) => ((x * y) % 2) + ((x * y) % 3) === 0,
  (x, y) => (((x * y) % 2) + ((x * y) % 3)) % 2 === 0, (x, y) => (((x + y) % 2) + ((x * y) % 3)) % 2 === 0,
];

/** Centros de los cuadros de alineación. */
function aligners(v: number) {
  if (v === 1) return [];
  const n = Math.floor(v / 7) + 2, size = v * 4 + 17, step = Math.floor((v * 8 + n * 3 + 5) / (n * 4 - 4)) * 2;
  return [6, ...Array.from({ length: n - 1 }, (_, i) => size - 7 - (n - 2 - i) * step)];
}

/** Un QR: filas de módulos (true = tinta), sin la zona de silencio. Nada si el texto no entra. */
export function codigoQR(text: string): boolean[][] | undefined {
  const bytes = new TextEncoder().encode(text);
  let v = 1;
  while (v <= 40 && capacidad(v) < bytes.length) v++;
  if (v > 40) return;
  const size = v * 4 + 17, grid = Array.from({ length: size }, () => new Array<boolean>(size).fill(false)), fixed = grid.map((r) => [...r]);
  const set = (x: number, y: number, on: boolean) => { if (x >= 0 && y >= 0 && x < size && y < size) { grid[y][x] = on; fixed[y][x] = true; } };
  for (let i = 0; i < size; i++) { set(6, i, i % 2 === 0); set(i, 6, i % 2 === 0); }
  for (const [cx, cy] of [[3, 3], [size - 4, 3], [3, size - 4]]) for (let y = -4; y <= 4; y++) for (let x = -4; x <= 4; x++) { const d = Math.max(Math.abs(x), Math.abs(y)); set(cx + x, cy + y, d !== 2 && d !== 4); }
  const marks = aligners(v), last = marks.length - 1;
  marks.forEach((cx, i) => marks.forEach((cy, j) => {
    if ((!i && !j) || (!i && j === last) || (i === last && !j)) return;
    for (let y = -2; y <= 2; y++) for (let x = -2; x <= 2; x++) set(cx + x, cy + y, Math.max(Math.abs(x), Math.abs(y)) !== 1);
  }));
  const format = (mask: number) => {
    // corrección M = 00
    let rem = mask;
    for (let i = 0; i < 10; i++) rem = (rem << 1) ^ ((rem >>> 9) * 0x537);
    const bits = ((mask << 10) | rem) ^ 0x5412, bit = (i: number) => ((bits >>> i) & 1) === 1;
    for (let i = 0; i <= 5; i++) set(8, i, bit(i));
    set(8, 7, bit(6)); set(8, 8, bit(7)); set(7, 8, bit(8));
    for (let i = 9; i < 15; i++) set(14 - i, 8, bit(i));
    for (let i = 0; i < 8; i++) set(size - 1 - i, 8, bit(i));
    for (let i = 8; i < 15; i++) set(8, size - 15 + i, bit(i));
    set(8, size - 8, true);
  };
  format(0);
  if (v >= 7) {
    let rem = v;
    for (let i = 0; i < 12; i++) rem = (rem << 1) ^ ((rem >>> 11) * 0x1f25);
    const bits = (v << 12) | rem;
    for (let i = 0; i < 18; i++) { const on = ((bits >>> i) & 1) === 1, a = size - 11 + (i % 3), b = Math.floor(i / 3); set(a, b, on); set(b, a, on); }
  }
  const all = codewords(bytes, v);
  let i = 0;
  recorrer(size, (x, y) => { if (!fixed[y][x]) { grid[y][x] = i < all.length * 8 && ((all[i >>> 3] >>> (7 - (i & 7))) & 1) === 1; i++; } });
  const flip = (m: number) => { for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) if (!fixed[y][x] && MASCARAS[m](x, y)) grid[y][x] = !grid[y][x]; };
  let best = 0, least = Infinity;
  for (let m = 0; m < 8; m++) { flip(m); format(m); const p = penalty(grid); if (p < least) { least = p; best = m; } flip(m); }
  flip(best); format(best);
  return grid;
}
/** El orden en zigzag en que se ponen (y se leen) los datos. */
export function recorrer(size: number, visit: (x: number, y: number) => void) {
  for (let right = size - 1; right >= 1; right -= 2) {
    if (right === 6) right = 5;
    for (let k = 0; k < size; k++) for (let j = 0; j < 2; j++) visit(right - j, ((right + 1) & 2) === 0 ? size - 1 - k : k);
  }
}

/** Cuánto estorba un dibujo para leerse: rachas, bloques, falsas esquinas y mucho de un solo color. */
function penalty(g: boolean[][]) {
  const n = g.length;
  let p = 0, dark = 0;
  const line = (at: (i: number) => boolean) => {
    let run = 0, color = false, hist = [0, 0, 0, 0, 0, 0, 0];
    const push = (r: number) => { hist = [hist[0] === 0 ? r + n : r, ...hist.slice(0, 6)]; };
    const fake = () => { const [, b, c, d, e, f] = hist, ok = b > 0 && c === b && d === b * 3 && e === b && f === b; return (ok && hist[0] >= b * 4 && hist[6] >= b ? 1 : 0) + (ok && hist[6] >= b * 4 && hist[0] >= b ? 1 : 0); };
    for (let i = 0; i < n; i++) {
      if (at(i) === color) { run++; if (run === 5) p += 3; else if (run > 5) p++; continue; }
      push(run);
      if (!color) p += fake() * 40;
      color = at(i); run = 1;
    }
    if (color) { push(run); run = 0; }
    push(run + n);
    p += fake() * 40;
  };
  for (let i = 0; i < n; i++) { line((x) => g[i][x]); line((y) => g[y][i]); }
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
    if (g[y][x]) dark++;
    if (x < n - 1 && y < n - 1 && g[y][x] === g[y][x + 1] && g[y][x] === g[y + 1][x] && g[y][x] === g[y + 1][x + 1]) p += 3;
  }
  return p + Math.max(0, Math.ceil(Math.abs(dark * 20 - n * n * 10) / (n * n)) - 1) * 10;
}

/**
 * El contorno de los módulos como un solo trazo: los que se tocan salen unidos, sin rayitas entre ellos y con menos cortes.
 * Con la zona de silencio incluida y centrado en el origen; cada módulo mide 1. Se rellena con la regla par-impar.
 */
export function trazoQR(g: boolean[][]): { d: string; lado: number } {
  const n = g.length, half = n / 2, on = (x: number, y: number) => Boolean(g[y]?.[x]), key = (x: number, y: number) => y * (n + 1) + x;
  // cada lado entre tinta y vacío, con la tinta a la derecha del avance
  const next = new Map<number, [number, number][]>();
  const side = (x0: number, y0: number, x1: number, y1: number) => { const k = key(x0, y0); (next.get(k) ?? next.set(k, []).get(k)!).push([x1, y1]); };
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (on(x, y)) {
    if (!on(x, y - 1)) side(x, y, x + 1, y);
    if (!on(x + 1, y)) side(x + 1, y, x + 1, y + 1);
    if (!on(x, y + 1)) side(x + 1, y + 1, x, y + 1);
    if (!on(x - 1, y)) side(x, y + 1, x, y);
  }
  let d = '';
  for (const [start, outs] of next) while (outs.length) {
    const sx = start % (n + 1), sy = Math.floor(start / (n + 1));
    let x = sx, y = sy, dx = 0, dy = 0, steps = '';
    let run = 0;
    const flush = () => { if (run) steps += dx ? `h${dx * run}` : `v${dy * run}`; run = 0; };
    do {
      const list = next.get(key(x, y))!;
      // donde dos módulos se tocan por la esquina, cada uno sigue por su lado
      const i = Math.max(0, list.findIndex(([u, v]) => (u - x) === -dy && (v - y) === dx)), [u, v] = list.splice(i, 1)[0];
      if (u - x !== dx || v - y !== dy) { flush(); dx = u - x; dy = v - y; }
      run++; x = u; y = v;
    } while (x !== sx || y !== sy);
    flush();
    d += `M${sx - half} ${sy - half}${steps}Z`;
  }
  return { d, lado: n + SILENCIO * 2 };
}
