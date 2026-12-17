// Letra tejida, como el pallay: cada # es un hilo flotante y el palo tiene siempre dos hilos de grueso.
import type { Estilo, Trazo } from './tipos';

type Glifo = readonly string[];
type Juego = Record<string, Glifo>;
const abre = (s: Record<string, string>): Juego => Object.fromEntries(Object.entries(s).map(([c, f]) => [c, f.split('/').flatMap((x) => { const [g, n] = x.split('*'); return Array<string>(Number(n ?? 1)).fill(g); })]));

/* ---------- mayúsculas de siete filas; `fila*3` la repite ---------- */

const MAYUS = abre({
  A: '..###../.#####./##...##*2/#######/##...##*2', B: '######./##...##*2/######./##...##*2/######.', C: '.#####./##...##/##.....*3/##...##/.#####.', D: '#####../##..##./##...##*3/##..##./#####..',
  E: '######/##....*2/#####./##....*2/######', F: '######/##....*2/#####./##....*3', G: '.#####./##...##/##...../##.####/##...##*2/.#####.', H: '##...##*3/#######/##...##*3', I: '####/.##.*5/####',
  J: '..####/...##.*3/##.##.*2/.###..', K: '##...##/##..##./##.##../####.../##.##../##..##./##...##', L: '##....*5/######*2', M: '##...##/###.###/#######/##.#.##/##...##*3', N: '##...##/###..##/####.##/##.####/##..###/##...##*2',
  O: '.#####./##...##*5/.#####.', P: '######./##...##*2/######./##.....*3', Q: '.#####./##...##*3/##.#.##/##..##./.###.##', R: '######./##...##*2/######./##.##../##..##./##...##', S: '.#####./##...##/##...../.#####./.....##/##...##/.#####.',
  T: '######*2/..##..*5', U: '##...##*5/#######/.#####.', V: '##...##*4/.##.##./..###../...#...', W: '##...##*3/##.#.##/#######/###.###/##...##', X: '##...##*2/.##.##./..###../.##.##./##...##*2', Y: '##...##*2/.##.##./..###..*4', Z: '#######/.....##/....##./...##../..##.../.##..../#######',
  0: '.#####./##...##/##..###/##.#.##/###..##/##...##/.#####.', 1: '..##../.###../..##..*4/######', 2: '.#####./##...##/.....##/...###./.##..../##...../#######', 3: '.#####./##...##/.....##/..####./.....##/##...##/.#####.', 4: '....##./...###./..####./.##.##./#######/....##.*2',
  5: '#######/##...../######./.....##*2/##...##/.#####.', 6: '.#####./##.....*2/######./##...##*2/.#####.', 7: '#######/.....##/....##./...##../..##...*3', 8: '.#####./##...##*2/.#####./##...##*2/.#####.', 9: '.#####./##...##*2/.######/.....##*2/.#####.',
  '&': '..###../.##.##.*2/..###../.##.###/##..##./.###.##', '+': '......*2/..##../######/..##../......*2', '.': '..*5/##*2', '-': '.....*3/#####/.....*3', '’': '##*2/.#/..*4', '!': '##*4/../##*2', '¡': '##*2/../##*4',
});

/* ---------- minúsculas: diez filas (la x ocupa de la 2 a la 8) ---------- */

const BAJAS = abre({
  a: '.......*2/.#####./.....##/.######/##...##*3/.######/.......', b: '##.....*2/######./##...##*5/######./.......', c: '.......*2/.#####./##...##/##.....*3/##...##/.#####./.......', d: '.....##*2/.######/##...##*5/.######/.......', e: '.......*2/.#####./##...##*2/#######/##.....*2/.######/.......',
  f: '..####/.##.../######/.##...*6/......', g: '.......*2/.######/##...##*3/.######/.....##/##...##/.#####.', h: '##.....*2/######./##...##*6/.......', i: '##/../##*7/..', j: '...##/...../...##*6/##.##/.###.', k: '##.....*2/##..##./##.##../####.../###..../####.../##.##../##..##./.......', l: '##*9/..',
  m: '..........*2/#########./##..##..##*6/..........', n: '.......*2/######./##...##*6/.......', o: '.......*2/.#####./##...##*5/.#####./.......', p: '.......*2/######./##...##*3/######./##.....*3', q: '.......*2/.######/##...##*3/.######/.....##*3', r: '......*2/##.###/####../##....*5/......',
  s: '.......*2/.######/##.....*2/.#####./.....##*2/######./.......', t: '.##...*2/######/.##...*5/..####/......', u: '.......*2/##...##*6/.######/.......', v: '.......*2/##...##*4/.##.##./..###../...#.../.......', w: '..........*2/##..##..##*5/.########./..##..##../..........', x: '.......*2/##...##*2/.##.##./..###../.##.##./##...##*2/.......',
  y: '.......*2/##...##*4/.######/.....##/##...##/.#####.', z: '.......*2/#######/.....##/....##./...##../..##.../.##..../#######/.......',
});
/** La mayúscula estirada a nueve filas, para ir con las minúsculas. La Q se dibujó aparte. */
const alta = (g: Glifo, c: string): Glifo => (c === 'Q' ? ['.#####.', '##...##', '##...##', '##...##', '##...##', '##...##', '##.#.##', '##..##.', '.###.##', '.......'] : [...[0, 1, 2, 2, 3, 4, 4, 5, 6].map((j) => g[j]), '.'.repeat(g[0].length)]);

/* ---------- tildes y letra angosta ---------- */

/** Una sola fila encima: la tilde hacia la derecha, la virgulilla entera, la diéresis en dos. */
const MARCA: Record<string, (w: number) => string> = {
  '́': (w) => '.'.repeat(Math.ceil(w / 2)) + '##' + '.'.repeat(Math.max(0, w - Math.ceil(w / 2) - 2)), '̃': (w) => '.' + '#'.repeat(w - 2) + '.', '̈': (w) => '##' + '.'.repeat(Math.max(0, w - 4)) + '##',
};
const marca = (m: string, w: number) => (w < 4 ? '##' : MARCA[m](w).slice(0, w));
/** A la letra con tilde se le quita una fila que se repite: así la marca queda suelta, con una fila libre debajo. */
const baja = (g: Glifo): Glifo => { const j = g.findIndex((f, i) => i > 0 && i < g.length - 1 && f === g[i - 1]); return g.filter((_, i) => i !== (j < 0 ? 2 : j)); };
const ANGOSTA = abre({ N: '##..##/###.##/######*2/##.###/##..##*2', M: MAYUS.M.join('/'), W: MAYUS.W.join('/'), m: '........*2/#######./##.##.##*6/........', V: '##.##*4/.###.*2/..#..', w: '........*2/##.##.##*5/.######./..#..#../........', K: '##..##/##.##./####../###.../####../##.##./##..##', X: '##.##*2/.###./..#../.###./##.##*2', Z: '#####/...##/..##./..##./.##../##.../#####', '&': '.###./##.##*2/.###./##.##/##.#./.##.#', 4: '...##/..###/.####/##.##/#####/...##*2' });
const angosta = (g: Glifo, c: string): Glifo => { const a = ANGOSTA[c]; if (a) return a; const w = g[0].length, fuera = w === 7 ? [2, 4] : w === 6 ? [2] : []; return g.map((f) => [...f].filter((_, i) => !fuera.includes(i)).join('')); };

const parteDe = (c: string) => { const [base, m] = c.normalize('NFD'); return { base, m: m && MARCA[m] ? m : undefined, raro: m !== undefined && !MARCA[m] }; };
/** En mayúsculas, ocho filas: la de las tildes (o vacía) y las siete de la letra. */
const mayus = (c: string, fina: boolean): Glifo | undefined => {
  const { base, m } = parteDe(c.toLocaleUpperCase('es')), g = MAYUS[base]; if (!g) return;
  const f = fina ? angosta(g, base) : g, w = f[0].length; return m ? [marca(m, w), '.'.repeat(w), ...baja(f)] : ['.'.repeat(w), ...f];
};
/** Como se escribió, en diez filas. */
const mixta = (c: string, fina: boolean): Glifo | undefined => {
  const { base, m } = parteDe(c);
  if (BAJAS[base]) { const g = fina ? angosta(BAJAS[base], base) : BAJAS[base], w = g[0].length; return m ? [marca(m, w), ...g.slice(1)] : g; }
  const g = MAYUS[base]; if (!g) return;
  const a = fina && ANGOSTA[base] ? alta(ANGOSTA[base], '') : fina ? angosta(alta(g, base), base) : alta(g, base), w = a[0].length;
  return m ? [marca(m, w), '.'.repeat(w), ...baja(baja(a.slice(0, 9))), '.'.repeat(w)] : a;
};

type Puesta = { x: number; g: Glifo };
/** Letras una tras otra, con un hilo libre (o `sep`) entre ellas. Devuelve también el ancho. */
function renglon(text: string, de: (c: string, fina: boolean) => Glifo | undefined, fina: boolean, sep: number) {
  const ps: Puesta[] = []; let x = 0;
  for (const c of text) { if (c === ' ') { x += 3; continue; } const g = de(c, fina); if (g) { ps.push({ x, g }); x += g[0].length + sep; } }
  return { ps, w: Math.max(1, x - sep) };
}

/* ---------- en la tela recta: la placa de los tocapus ---------- */

const par = (a: number, b: number) => `${a}${b < 0 ? '' : ' '}${b}`;
/** Tramos de hilos flotantes en medios hilos, con las puntas inclinadas una fila a cada lado. La primera fila de la caja es impar. */
function teje(casillas: readonly (readonly boolean[])[], x0: number, y0: number): string {
  type Tramo = { x: number; y: number; k: number; n: number };
  const sigue = new Map<string, Tramo>(), tramos: Tramo[] = [];
  casillas.forEach((f, y) => { for (let x = 0; x < f.length; x++) { if (!f[x]) continue; let k = 1; while (f[x + k]) k++; const u = sigue.get(`${x},${k}`); if (u && u.y + u.n === y) u.n++; else { const z = { x, y, k, n: 1 }; sigue.set(`${x},${k}`, z); tramos.push(z); } x += k; } });
  return tramos.map(({ x, y, k, n }) => {
    const va = Array.from({ length: n }, (_, j) => ((y + j) % 2 ? 1 : -1));
    return `M${par(Math.round((x + x0) * 2) + (y % 2 ? 0 : 1), (y + y0) * 2)}h${k * 2}${va.map((q) => `l${par(q, 2)}`).join('')}h${-k * 2}${va.slice(1).reverse().map((q) => `l${par(-q, -2)}`).join('')}z`;
  }).join('');
}
/** La placa crece de a dos tocapus (cada uno son 12 hilos): primero la palabra en su letra, después la angosta. */
const PLACAS = [46, 70];
export const TELAR: Estilo = {
  partes: ['letra', 'placa'], max: 12, sabe: (c) => c === ' ' || Boolean(mixta(c, false)) && !parteDe(c).raro,
  dibuja(text, cual, [W, H]): Trazo {
    const box: [number, number] = [W * 2, H * 2], t = [...text];
    const cabe = PLACAS.flatMap((w) => [false, true].map((fina) => ({ w, fina, r: renglon(t.join(''), mixta, fina, 1) }))), orden = [cabe[0], cabe[2], cabe[1], cabe[3]];
    const { w, r } = orden.find((c) => c.r.w <= c.w - 5) ?? cabe[3], k = Math.min(1, (w - 3) / r.w);
    if (cual === 'placa') return { d: w === PLACAS[0] ? '' : teje(Array.from({ length: H }, () => Array<boolean>(w).fill(true)), -w / 2, -H / 2), box, k: 1 };
    const x0 = -Math.floor(r.w / 2), filas = Array.from({ length: H }, () => Array<boolean>(r.w).fill(false));
    for (const { x, g } of r.ps) g.forEach((f, j) => [...f].forEach((c, i) => { if (c === '#' && filas[j]) filas[j][x + i] = true; }));
    const d = teje(filas, x0, -H / 2);
    return { d: k === 1 ? d : d.replace(/-?\d+/g, (v) => String(Math.round(Number(v) * k * 10) / 10)), box, k: 1 };
  },
};

/* ---------- en la faja redonda: pallay alrededor de una foto ---------- */

/** 200 hilos de vuelta y 13 filas, de 29,2 a 19,6 mm del centro; se escribe en veinteavos de mm. */
const K = 200, FILAS = 13, R1 = 29.2, R0 = 19.6, E = 20, EJE = 5, ALTO = (R1 - R0) / FILAS;
/** Rombos con su ojo y aspas, uno de cada cada veinte hilos: ¿va hilo blanco en la columna `x`, fila `y`? */
const pallay = (x: number, y: number) => {
  const m = ((x % 20) + 20) % 20, v = Math.abs(y - 6), a = Math.min(Math.abs(m - 5), Math.abs(m - 25)) + v, u = Math.abs(m - 15), b = u + v;
  return (a > 2 && a < 5) || a === 0 || b < 2 || (b === 4 && (u === 0 || v === 0)) || (u === v && v < 5);
};
/** Los hilos de las filas dadas, cada tramo con las puntas inclinadas y siguiendo la curva si es largo. */
function enrolla(hay: (x: number, y: number) => boolean, filas: readonly number[], paso = 1): string {
  const de = paso === 1 ? 0 : -K / 2, hasta = de + K, vuelta = (i: number) => (i >= K / 2 ? i - K : i);
  const ang = (i: number) => ((i * paso) / K) * 6.283185 + 1.570796, p = (i: number, r: number) => [Math.round(Math.cos(ang(i)) * r * E), Math.round(Math.sin(ang(i)) * r * E)];
  let d = '', X = 0, Y = 0;
  for (const j of filas) {
    const R = R1 - j * ALTO + 0.04, q = R - ALTO - 0.04, g = j % 2 ? 0.13 : -0.13;
    for (let i = de; i < hasta; i++) {
      if (!hay(vuelta(i), j)) continue;
      let e = i; while (e < hasta && e - i < 40 && hay(vuelta(e), j)) e++;
      const [A, B, C, D] = [p(i + g, R), p(e + g, R), p(e - g, q), p(i - g, q)], arco = (r: number, s: number) => `a${Math.round(r * E)} ${Math.round(r * E)} 0 0 ${s} `;
const v = [[A, B], [B, C], [C, D]].map(([o, f]) => par(f[0] - o[0], f[1] - o[1]));
      d += `m${par(A[0] - X, A[1] - Y)}${e - i > 4 ? `${arco(R, 1)}${v[0]}l${v[1]}${arco(q, 0)}${v[2]}` : `l${v.map((t, n) => (n && t[0] !== '-' ? ` ${t}` : t)).join('')}`}z`;
      [X, Y] = A; i = e - 1;
    }
  }
  return d;
}
export const FAJA: Estilo = {
  partes: ['palabra', 'pallay-afuera', 'pallay-adentro'], max: 22, sabe: (c) => c === ' ' || Boolean(mayus(c, false)) && !parteDe(c).raro,
  dibuja(text, cual): Trazo {
    const box: [number, number] = [R1 * 2 * E, R1 * 2 * E], cabe = [false, true].map((fina) => renglon(text, mayus, fina, 2));
    const r = cabe.find((c) => c.w <= 134) ?? cabe[1], k = Math.min(1, 154 / r.w), w = Math.round(r.w * k);
    // el hueco se abre hasta el ojo de un rombo, así el tejido se corta igual a los dos lados
    const medio = r.ps.length ? 5 + 10 * Math.ceil((w / 2 + 2.5 - 5) / 10) : -1, libre = (x: number) => Math.abs(x - EJE) > medio;
    if (cual !== 'palabra') {
      const hay = (x: number, y: number) => y === 1 || y === 11 || (pallay(x, y) && libre(x));
      return { d: enrolla(hay, cual === 'pallay-afuera' ? [1, 2, 3, 4, 5] : [6, 7, 8, 9, 10, 11]), box, k: 1 };
    }
    // la faja corre en sentido horario desde abajo: de cabeza hacia el centro, se lee derecha
    const x0 = -Math.round(r.w / 2), en = new Set<string>(), giro = EJE / k;
    for (const { x, g } of r.ps) g.forEach((f, j) => [...f].forEach((c, i) => { if (c === '#') en.add(`${-(x0 + x + i) - 1},${10 - j}`); }));
    return { d: enrolla((x, y) => en.has(`${x - Math.round(giro)},${y}`), [3, 4, 5, 6, 7, 8, 9, 10], k), box, k: 1 };
  },
};
