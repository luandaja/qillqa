// Pasa los SVG de las tres cartas que eran páginas fijas (public/designs/) a dibujos de plantilla: cada grupo del SVG
// queda como un trazo en mm, centrado en la carta, con las curvas en rectas cortas y sin los puntos que no se notan al cortar.
// Uso: pnpm tsx tools/cartas-dibujos.ts  → escribe src/lib/proyectos/plantillas/cartas/_dibujos.ts
import fs from 'node:fs';
import path from 'node:path';
import { simplify, type Point } from '../src/lib/corte/trazo';

const root = process.cwd();
const FILES = ['tarjeta-andina', 'arbol-kantu', 'tapa-adviento'];
/** Cuánto se puede apartar el trazo simplificado del original, en mm: la cuchilla no llega a notarlo. */
const TOL = 0.04;

type Loop = Point[];

/** Los lazos cerrados de un `d` con comandos absolutos (M L H V C A Z, que es lo que escriben los generadores). */
function loopsOf(d: string): Loop[] {
  const out: Loop[] = [];
  let cur: Loop = [], at: Point = [0, 0], start: Point = [0, 0];
  const toks = d.match(/[MLHVCAZmlhvcaz]|-?\d*\.?\d+(?:e-?\d+)?/g) ?? [];
  let i = 0, cmd = '';
  const num = () => Number(toks[i++]);
  const close = () => { if (cur.length > 2) out.push(cur); cur = []; };
  while (i < toks.length) {
    if (/[A-Za-z]/.test(toks[i])) cmd = toks[i++];
    if (cmd !== cmd.toUpperCase()) throw new Error(`comando relativo ${cmd}: no se esperaba`);
    switch (cmd) {
      case 'M': close(); at = [num(), num()]; start = at; cur.push(at); cmd = 'L'; break;
      case 'L': at = [num(), num()]; cur.push(at); break;
      case 'H': at = [num(), at[1]]; cur.push(at); break;
      case 'V': at = [at[0], num()]; cur.push(at); break;
      case 'C': {
        const [a, b, c] = [[num(), num()], [num(), num()], [num(), num()]] as Point[];
        const p0 = at, n = 12;
        for (let k = 1; k <= n; k++) {
          const t = k / n, u = 1 - t;
          cur.push([u * u * u * p0[0] + 3 * u * u * t * a[0] + 3 * u * t * t * b[0] + t * t * t * c[0], u * u * u * p0[1] + 3 * u * u * t * a[1] + 3 * u * t * t * b[1] + t * t * t * c[1]]);
        }
        at = c; break;
      }
      case 'A': {
        const [rx, ry, rot, large, sweep, x, y] = [num(), num(), num(), num(), num(), num(), num()];
        cur.push(...arc(at, [x, y], rx, ry, rot, Boolean(large), Boolean(sweep)));
        at = [x, y]; break;
      }
      case 'Z': close(); at = start; i += 0; cmd = ''; break;
      default: throw new Error(`comando ${cmd}`);
    }
    if (cmd === '' && i < toks.length && !/[A-Za-z]/.test(toks[i])) throw new Error('números sueltos tras Z');
  }
  close();
  return out;
}

/** Arco SVG en puntos (conversión de extremos a centro, SVG 1.1 apéndice F.6). */
function arc([x1, y1]: Point, [x2, y2]: Point, rx: number, ry: number, deg: number, large: boolean, sweep: boolean): Point[] {
  const f = (deg * Math.PI) / 180, cos = Math.cos(f), sin = Math.sin(f);
  const dx = (x1 - x2) / 2, dy = (y1 - y2) / 2, xp = cos * dx + sin * dy, yp = -sin * dx + cos * dy;
  const lam = (xp * xp) / (rx * rx) + (yp * yp) / (ry * ry);
  if (lam > 1) { rx *= Math.sqrt(lam); ry *= Math.sqrt(lam); }
  const sign = large === sweep ? -1 : 1;
  const k = sign * Math.sqrt(Math.max(0, (rx * rx * ry * ry - rx * rx * yp * yp - ry * ry * xp * xp) / (rx * rx * yp * yp + ry * ry * xp * xp)));
  const cxp = (k * rx * yp) / ry, cyp = (-k * ry * xp) / rx;
  const cx = cos * cxp - sin * cyp + (x1 + x2) / 2, cy = sin * cxp + cos * cyp + (y1 + y2) / 2;
  const ang = (ux: number, uy: number, vx: number, vy: number) => Math.atan2(ux * vy - uy * vx, ux * vx + uy * vy);
  const t1 = ang(1, 0, (xp - cxp) / rx, (yp - cyp) / ry);
  let dt = ang((xp - cxp) / rx, (yp - cyp) / ry, (-xp - cxp) / rx, (-yp - cyp) / ry);
  if (!sweep && dt > 0) dt -= 2 * Math.PI;
  if (sweep && dt < 0) dt += 2 * Math.PI;
  const n = Math.max(4, Math.ceil(Math.abs(dt) / (Math.PI / 24)));
  return Array.from({ length: n }, (_, j) => {
    const t = t1 + (dt * (j + 1)) / n;
    return [cx + rx * Math.cos(t) * cos - ry * Math.sin(t) * sin, cy + rx * Math.cos(t) * sin + ry * Math.sin(t) * cos] as Point;
  });
}

const r2 = (v: number) => String(Math.round(v * 100) / 100);
/** Corto: «-.5» en vez de «-0.5», y el signo menos ya separa los números. */
const short = (v: number) => r2(v).replace(/^(-?)0\./, '$1.');
const pair = (x: number, y: number) => `${short(x)}${y < 0 ? '' : ' '}${short(y)}`;
/**
 * Un dibujo por grupo, centrado en su propia caja: así la capa se elige, se mueve y se escala como cualquier figura.
 * `x`, `y`: centro de la caja medido desde el centro de la carta. Cada lazo empieza en absoluto y sigue en relativo,
 * en centésimas de mm redondeadas sin que el error se acumule.
 */
/** Una capa de plantilla no pasa de 7500 letras (lo revisan las pruebas): una isla que no cabe se simplifica más, hasta 0,1 mm. */
const MAX = 7500;
function dibujo(loops: Loop[], w: number, h: number) {
  const simple = loops.map((l) => simplify(l, TOL));
  const xs = simple.flat().map((p) => p[0]), ys = simple.flat().map((p) => p[1]);
  const [x0, x1, y0, y1] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)], cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
  const dOf = (l: Loop) => {
    const pts = l.map(([x, y]): Point => [Math.round((x - cx) * 100) / 100, Math.round((y - cy) * 100) / 100]);
    return `M${pair(...pts[0])}l${pts.slice(1).map(([x, y], i) => pair(x - pts[i][0], y - pts[i][1])).join(' ')}z`;
  };
  // cada isla (un contorno de afuera con sus huecos y lo que haya dentro) va entera en un trazo: si se partiera, un hueco saldría lleno
  const islas = new Map<number, number[]>();
  simple.forEach((_, i) => { const r = raiz(simple, i); islas.set(r, [...(islas.get(r) ?? []), i]); });
  const trazos = [...islas.values()].map((ids) => {
    let tol = TOL, d = ids.map((i) => dOf(simple[i])).join('');
    while (d.length > MAX && tol < 0.1) { tol += 0.01; d = ids.map((i) => dOf(simplify(loops[i], tol))).join(''); }
    return d;
  });
  return `{ x: ${r2(cx - w / 2)}, y: ${r2(cy - h / 2)}, box: [${r2(x1 - x0)}, ${r2(y1 - y0)}], d: [${trazos.map((p) => `'${p}'`).join(', ')}] }`;
}

const area = (l: Loop) => Math.abs(l.reduce((s, [x, y], i) => { const [u, v] = l[(i + 1) % l.length]; return s + x * v - u * y; }, 0) / 2);
function dentro([x, y]: Point, l: Loop) {
  let inside = false;
  for (let i = 0, j = l.length - 1; i < l.length; j = i++) {
    const [xi, yi] = l[i], [xj, yj] = l[j];
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) inside = !inside;
  }
  return inside;
}
/** El lazo más grande que contiene al lazo `i` (o él mismo). */
function raiz(all: Loop[], i: number) {
  let best = i, big = area(all[i]);
  all.forEach((l, j) => { if (j !== i && area(l) > big && dentro(all[i][0], l)) { best = j; big = area(l); } });
  return best;
}

// Los de src/privados.json van a su propio archivo: solo los carga `pnpm dev` (ver templates/index.ts) y no se publican.
const { privados } = JSON.parse(fs.readFileSync(path.join(root, 'src/privados.json'), 'utf8')) as { privados: string[] };
const GENERADO = '// Generado con `pnpm tsx tools/cartas-dibujos.ts` desde public/designs/ (las cartas que eran páginas fijas). No editar a mano.';
const publico = [GENERADO, '// Un dibujo por grupo del SVG, en mm: su centro (desde el centro de la carta), su caja y su trazo centrado en ella.', '', '/** `d`: una isla por elemento (un contorno con sus huecos), para poder repartirlas en capas sin romper un hueco. */', 'export interface Dibujo { x: number; y: number; box: [number, number]; d: string[] }', ''];
const privado = [GENERADO, '// Diseños de src/privados.json: solo para las plantillas privada-*.ts, que no se publican.', '', "import type { Dibujo } from './_dibujos';", ''];
for (const file of FILES) {
  const svg = fs.readFileSync(path.join(root, 'public/designs', `${file}.svg`), 'utf8');
  const [, w, h] = svg.match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/)!.map(Number) as [unknown, number, number];
  const groups = [...svg.matchAll(/<g id="([^"]+)" data-label="([^"]*)">([\s\S]*?)<\/g>/g)];
  const entries: string[] = [];
  for (const [, id, , body] of groups) {
    const ds = [...body.matchAll(/ d="([^"]+)"/g)].map((m) => m[1]);
    if (!ds.length) continue;
    entries.push(`  '${id}': ${dibujo(ds.flatMap(loopsOf), w, h)},`);
  }
  (privados.includes(file) ? privado : publico).push(`/** ${file}.svg: ${r2(w)} × ${r2(h)} mm. */`, `export const ${file.replace(/-(\w)/g, (_, c: string) => c.toUpperCase())}: { w: number; h: number; d: Record<string, Dibujo> } = { w: ${r2(w)}, h: ${r2(h)}, d: {`, ...entries, '} };', '');
}
const dir = path.join(root, 'src/lib/proyectos/plantillas/cartas');
fs.mkdirSync(dir, { recursive: true });
fs.writeFileSync(path.join(dir, '_dibujos.ts'), publico.join('\n'));
fs.writeFileSync(path.join(dir, '_dibujos-privados.ts'), privado.join('\n'));
