// Trazos SVG para sacar recursos de las plantillas: leerlos, quedarse con una parte, llevarlos a otro lugar y escribirlos cortos.
/** [a, b, c, d, e, f], como en SVG. */
export type Matrix = readonly [number, number, number, number, number, number];
export type Seg = { c: 'M' | 'L' | 'C' | 'Q' | 'A' | 'Z'; p: number[] };
export type Box = readonly [x0: number, y0: number, x1: number, y1: number];

const SIZE: Record<string, number> = { M: 2, L: 2, H: 1, V: 1, C: 6, S: 4, Q: 4, T: 2, A: 7, Z: 0 };

/** Todo a coordenadas absolutas y a M L C Q A Z. */
export function parse(d: string): Seg[] {
  const out: Seg[] = [];
  let i = 0, x = 0, y = 0, sx = 0, sy = 0, cx = 0, cy = 0, before = '';
  const skip = () => { while (i < d.length && /[\s,]/.test(d[i])) i++; };
  const num = () => {
    skip();
    const m = /^[+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?/.exec(d.slice(i, i + 40));
    if (!m) throw new Error(`trazo ilegible cerca de «${d.slice(i, i + 20)}»`);
    i += m[0].length;
    return Number(m[0]);
  };
  // las banderas de un arco pueden venir pegadas: «0 01-3»
  const flag = () => { skip(); return Number(d[i++]); };
  let cmd = '';
  while (skip(), i < d.length) {
    if (/[a-zA-Z]/.test(d[i])) cmd = d[i++];
    else if (cmd === 'M') cmd = 'L';
    else if (cmd === 'm') cmd = 'l';
    const C = cmd.toUpperCase(), rel = cmd !== C, ox = rel ? x : 0, oy = rel ? y : 0;
    const v = C === 'A' ? [num(), num(), num(), flag(), flag(), num(), num()] : Array.from({ length: SIZE[C] }, num);
    if (C === 'M' || C === 'L') { [x, y] = [v[0] + ox, v[1] + oy]; out.push({ c: C, p: [x, y] }); if (C === 'M') [sx, sy] = [x, y]; }
    else if (C === 'H') { x = v[0] + ox; out.push({ c: 'L', p: [x, y] }); }
    else if (C === 'V') { y = v[0] + oy; out.push({ c: 'L', p: [x, y] }); }
    else if (C === 'C' || C === 'S') {
      const a = v.map((n, k) => n + (k % 2 ? oy : ox));
      const p = C === 'C' ? a : [...(/[CS]/.test(before) ? [2 * x - cx, 2 * y - cy] : [x, y]), ...a];
      out.push({ c: 'C', p }); [cx, cy, x, y] = p.slice(2) as [number, number, number, number];
    } else if (C === 'Q' || C === 'T') {
      const a = v.map((n, k) => n + (k % 2 ? oy : ox));
      const p = C === 'Q' ? a : [...(/[QT]/.test(before) ? [2 * x - cx, 2 * y - cy] : [x, y]), ...a];
      out.push({ c: 'Q', p }); [cx, cy, x, y] = p as [number, number, number, number];
    } else if (C === 'A') { [x, y] = [v[5] + ox, v[6] + oy]; out.push({ c: 'A', p: [...v.slice(0, 5), x, y] }); }
    else if (C === 'Z') { [x, y] = [sx, sy]; out.push({ c: 'Z', p: [] }); }
    before = C;
  }
  return out;
}

/** Un arco como curvas (para estirarlo distinto a lo ancho y a lo alto). */
function arcToCubics([x0, y0]: number[], [rx, ry, rot, large, sweep, x, y]: number[]): Seg[] {
  if (!rx || !ry) return [{ c: 'L', p: [x, y] }];
  const a = (rot * Math.PI) / 180, cos = Math.cos(a), sin = Math.sin(a);
  const mx = (x0 - x) / 2, my = (y0 - y) / 2, u = cos * mx + sin * my, v = -sin * mx + cos * my;
  const grow = Math.max(1, Math.sqrt((u / rx) ** 2 + (v / ry) ** 2));
  const RX = Math.abs(rx) * grow, RY = Math.abs(ry) * grow;
  const q = Math.sqrt(Math.max(0, (RX * RY) ** 2 - (RX * v) ** 2 - (RY * u) ** 2) / ((RX * v) ** 2 + (RY * u) ** 2 || 1)) * (large === sweep ? -1 : 1);
  const cu = (q * RX * v) / RY, cv = (-q * RY * u) / RX;
  const cx = cos * cu - sin * cv + (x0 + x) / 2, cy = sin * cu + cos * cv + (y0 + y) / 2;
  const from = Math.atan2((v - cv) / RY, (u - cu) / RX);
  let turn = Math.atan2((-v - cv) / RY, (-u - cu) / RX) - from;
  if (sweep && turn < 0) turn += 2 * Math.PI;
  if (!sweep && turn > 0) turn -= 2 * Math.PI;
  const n = Math.max(1, Math.ceil(Math.abs(turn) / (Math.PI / 2) - 1e-6)), step = turn / n, k = (4 / 3) * Math.tan(step / 4);
  const at = (p: number, q2: number) => [cx + cos * RX * p - sin * RY * q2, cy + sin * RX * p + cos * RY * q2];
  return Array.from({ length: n }, (_, j) => {
    const s = from + j * step, e = s + step;
    return { c: 'C' as const, p: [...at(Math.cos(s) - k * Math.sin(s), Math.sin(s) + k * Math.cos(s)), ...at(Math.cos(e) + k * Math.sin(e), Math.sin(e) - k * Math.cos(e)), ...(j === n - 1 ? [x, y] : at(Math.cos(e), Math.sin(e)))] };
  });
}

export function move(segs: Seg[], [a, b, c, d, e, f]: Matrix): Seg[] {
  const same = Math.abs(a * a + b * b - (c * c + d * d)) < 1e-9 && Math.abs(a * c + b * d) < 1e-9;
  const k = Math.hypot(a, b), turn = (Math.atan2(b, a) * 180) / Math.PI, flip = a * d - b * c < 0;
  const pts = (p: number[]) => p.map((_, i) => (i % 2 ? b * p[i - 1] + d * p[i] + f : a * p[i] + c * p[i + 1] + e));
  const out: Seg[] = [];
  let at = [0, 0], start = [0, 0];
  for (const s of segs) {
    if (s.c === 'A' && same) {
      const [rx, ry, rot, large, sweep, x, y] = s.p;
      out.push({ c: 'A', p: [rx * k, ry * k, (flip ? -rot : rot) + turn, large, flip ? 1 - sweep : sweep, ...pts([x, y])] });
    } else if (s.c === 'A') out.push(...arcToCubics(at, s.p).map((x) => ({ c: x.c, p: pts(x.p) })));
    else out.push({ c: s.c, p: pts(s.p) });
    if (s.c === 'Z') at = start; else at = s.p.slice(-2);
    if (s.c === 'M') start = at;
  }
  return out;
}

/** Lo que se sale de la caja se aplana contra su borde (para cortar derecho una pared o un fondo que seguía de largo). */
export function clamp(segs: Seg[], [x0, y0, x1, y1]: Box, line = false): Seg[] {
  let at = [0, 0];
  const out: Seg[] = [];
  for (const s of segs) {
    out.push(...(s.c === 'A' ? arcToCubics(at, s.p) : [s]).map((q) => ({ c: q.c, p: q.p.map((v, i) => (i % 2 ? Math.min(y1, Math.max(y0, v)) : Math.min(x1, Math.max(x0, v)))) })));
    if (s.c !== 'Z') at = s.p.slice(-2);
  }
  return subpaths(out).filter((p) => { const b = boxOf(p); return line ? b[2] - b[0] + b[3] - b[1] > 0.01 : b[2] - b[0] > 0.01 && b[3] - b[1] > 0.01; }).flat();
}

/** Cada parte suelta del trazo. */
export function subpaths(segs: Seg[]) {
  const out: Seg[][] = [];
  for (const s of segs) {
    if (s.c === 'M' || !out.length) out.push([]);
    // después de cerrar, lo que sigue sin M arranca donde empezó la parte
    if (s.c !== 'M' && !out.at(-1)!.length) out.at(-1)!.push({ c: 'M', p: [0, 0] });
    out.at(-1)!.push(s);
  }
  return out.filter((p) => p.length > 1);
}

export function boxOf(segs: Seg[]): Box {
  let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity, at = [0, 0];
  const see = (x: number, y: number) => { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); };
  const curve = (p: number[]) => {
    const P = p.length === 6 ? [...at, ...p] : [...at, at[0] + (2 / 3) * (p[0] - at[0]), at[1] + (2 / 3) * (p[1] - at[1]), p[2] + (2 / 3) * (p[0] - p[2]), p[3] + (2 / 3) * (p[1] - p[3]), p[2], p[3]];
    for (let i = 1; i <= 24; i++) { const t = i / 24, u = 1 - t, w = [u ** 3, 3 * u * u * t, 3 * u * t * t, t ** 3]; see(w[0] * P[0] + w[1] * P[2] + w[2] * P[4] + w[3] * P[6], w[0] * P[1] + w[1] * P[3] + w[2] * P[5] + w[3] * P[7]); }
  };
  for (const s of segs) {
    if (s.c === 'Z') continue;
    if (s.c === 'A') for (const c of arcToCubics(at, s.p)) { if (c.c === 'C') curve(c.p); else see(c.p[0], c.p[1]); at = c.p.slice(-2); }
    else if (s.c === 'C' || s.c === 'Q') curve(s.p);
    else see(s.p[0], s.p[1]);
    at = s.p.slice(-2);
  }
  return [x0, y0, x1, y1];
}

/** Escrito en relativo, con `dec` decimales; lo que se redondea no se acumula. */
export function write(segs: Seg[], dec = 1) {
  const q = 10 ** dec, r = (v: number) => Math.round(v * q) / q;
  let out = '', last = '', x = 0, y = 0, sx = 0, sy = 0;
  const put = (c: string, nums: number[], flags = false) => {
    let s = '';
    nums.forEach((v, i) => {
      const t = String(r(v) || 0).replace(/^(-?)0\./, '$1.');
      s += (i && !t.startsWith('-') && !(flags && i === 4) ? ' ' : '') + t;
    });
    const again = c === last && c !== 'z' && c !== 'm';
    out += again ? (s.startsWith('-') ? s : ` ${s}`) : c + s;
    last = c;
  };
  for (const { c, p: own } of segs) {
    const p = [...own];
    if (c === 'Z') { if (last !== 'z') put('z', []); [x, y] = [sx, sy]; continue; }
    const end = p.slice(-2).map(r), dx = end[0] - x, dy = end[1] - y;
    if (c === 'M') { put('m', [dx, dy]); [sx, sy] = end; }
    else if (c === 'L' && !r(dx) && !r(dy)) {
      // un punto es un trazo sin largo con la punta redonda: el canvas no pinta los que miden cero
      if (last === 'm') { put('h', [1 / q]); x = r(x + 1 / q); }
      continue;
    } else if (c === 'L') { if (!r(dy)) put('h', [dx]); else if (!r(dx)) put('v', [dy]); else put('l', [dx, dy]); }
    else if (c === 'A') {
      // media vuelta justa: con los números redondeados el radio sobra un pelo y el círculo sale chueco; si falta, SVG lo estira a la medida exacta
      const t = (p[2] * Math.PI) / 180, half = Math.hypot((Math.cos(t) * dx + Math.sin(t) * dy) / p[0], (Math.cos(t) * dy - Math.sin(t) * dx) / p[1]) / 2;
      if (half > 0.985) { p[0] *= 0.96; p[1] *= 0.96; }
      put('a', [p[0], p[1], Math.round(p[2] * 10) / 10, p[3], p[4], dx, dy]);
    }
    else { if (!r(dx) && !r(dy) && p.every((v, i) => !r(v - (i % 2 ? y : x)))) continue; put(c.toLowerCase(), p.map((v, i) => r(v) - (i % 2 ? y : x))); }
    [x, y] = end;
  }
  // el primer punto es absoluto
  return out.replace(/^m/, 'M');
}
