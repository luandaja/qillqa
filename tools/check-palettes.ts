// Verifica las paletas de src/lib/botones/palettes.ts y (opcional) dibuja una hoja de muestras.
//   pnpm tsx tools/check-palettes.ts            → tabla + reglas duras (sale con código 1 si algo falla)
//   pnpm tsx tools/check-palettes.ts --png .render/paletas.png   → además, PNG con muestras de botón
//
// Reglas duras por paleta (los colores se ordenan por luminancia, igual que en la app):
//   · 5 colores #RRGGBB en mayúsculas, ids únicos, grupo conocido.
//   · oscuro (el 1.º) con luminancia relativa WCAG ≤ 0,08; claro (el 5.º) ≥ 0,70; contraste oscuro/claro ≥ 7:1.
//   · los 3 medios distintos entre sí (ΔE2000 ≥ 12) y cada uno con contraste ≥ 3:1 contra el oscuro o el claro.
//   · imprimible en inyección: ningún medio más oscuro que L* 35 (se empasta) y nada fuera de la gama CMYK
//     aproximada (azules, verdes y cianes RGB muy saturados que al imprimir se apagan).
import { pathToFileURL } from 'node:url';
import { join, resolve, dirname } from 'node:path';
import { mkdirSync, writeFileSync } from 'node:fs';

const root = resolve(import.meta.dirname, '..');
const { PALETTES, PALETTE_GROUPS } = (await import(pathToFileURL(join(root, 'src/lib/botones/palettes.ts')).href)) as {
  PALETTES: { id: string; name: string; group: string; colors: string[] }[];
  PALETTE_GROUPS: string[];
};

// ---------- color ----------
type RGB = [number, number, number];
type Lab = [number, number, number];
const hexRgb = (h: string): RGB => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)) as RGB;
const lin = (c: number) => { c /= 255; return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4; };
export const lum = (h: string) => { const [r, g, b] = hexRgb(h).map(lin); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
export const contrast = (a: string, b: string) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
export function lab(h: string): Lab {
  const [r, g, b] = hexRgb(h).map(lin);
  const X = (0.4124564 * r + 0.3575761 * g + 0.1804375 * b) / 0.95047;
  const Y = 0.2126729 * r + 0.7151522 * g + 0.072175 * b;
  const Z = (0.0193339 * r + 0.119192 * g + 0.9503041 * b) / 1.08883;
  const f = (t: number) => (t > 216 / 24389 ? Math.cbrt(t) : (24389 / 27 * t + 16) / 116);
  return [116 * f(Y) - 16, 500 * (f(X) - f(Y)), 200 * (f(Y) - f(Z))];
}
const lch = (h: string) => { const [L, a, b] = lab(h); return { L, C: Math.hypot(a, b), H: ((Math.atan2(b, a) * 180) / Math.PI + 360) % 360 }; };
export function dE2000(h1: string, h2: string) {
  const [L1, a1, b1] = lab(h1), [L2, a2, b2] = lab(h2);
  const rad = Math.PI / 180, deg = 180 / Math.PI;
  const C1 = Math.hypot(a1, b1), C2 = Math.hypot(a2, b2), Cm = (C1 + C2) / 2;
  const G = 0.5 * (1 - Math.sqrt(Cm ** 7 / (Cm ** 7 + 25 ** 7)));
  const ap1 = a1 * (1 + G), ap2 = a2 * (1 + G);
  const Cp1 = Math.hypot(ap1, b1), Cp2 = Math.hypot(ap2, b2);
  const hp = (a: number, b: number) => (a === 0 && b === 0 ? 0 : (Math.atan2(b, a) * deg + 360) % 360);
  const hp1 = hp(ap1, b1), hp2 = hp(ap2, b2);
  const dL = L2 - L1, dC = Cp2 - Cp1;
  let dh = 0;
  if (Cp1 * Cp2 !== 0) { dh = hp2 - hp1; if (dh > 180) dh -= 360; else if (dh < -180) dh += 360; }
  const dH = 2 * Math.sqrt(Cp1 * Cp2) * Math.sin((dh / 2) * rad);
  const Lm = (L1 + L2) / 2, Cpm = (Cp1 + Cp2) / 2;
  let hm = hp1 + hp2;
  if (Cp1 * Cp2 !== 0) { if (Math.abs(hp1 - hp2) > 180) hm += hp1 + hp2 < 360 ? 360 : -360; hm /= 2; }
  const T = 1 - 0.17 * Math.cos((hm - 30) * rad) + 0.24 * Math.cos(2 * hm * rad) + 0.32 * Math.cos((3 * hm + 6) * rad) - 0.2 * Math.cos((4 * hm - 63) * rad);
  const dTh = 30 * Math.exp(-(((hm - 275) / 25) ** 2));
  const Rc = 2 * Math.sqrt(Cpm ** 7 / (Cpm ** 7 + 25 ** 7));
  const Sl = 1 + (0.015 * (Lm - 50) ** 2) / Math.sqrt(20 + (Lm - 50) ** 2), Sc = 1 + 0.045 * Cpm, Sh = 1 + 0.015 * Cpm * T;
  const Rt = -Math.sin(2 * dTh * rad) * Rc;
  return Math.sqrt((dL / Sl) ** 2 + (dC / Sc) ** 2 + (dH / Sh) ** 2 + Rt * (dC / Sc) * (dH / Sh));
}
// Gama CMYK aproximada (papel, inyección casera): croma máximo por tono. Lo que pasa de aquí se apaga al imprimir.
// Verdes/cianes/azules/violetas son la zona débil; además, cianes muy claros y saturados (tipo #00FFFF) no existen en tinta.
function outOfGamut(h: string): string | null {
  const { L, C, H } = lch(h);
  if (H >= 125 && H < 200 && C > 62) return `verde RGB (C* ${C.toFixed(0)})`;
  if (H >= 200 && H < 250 && C > 50) return `cian RGB (C* ${C.toFixed(0)})`;
  if (H >= 250 && H < 320 && C > 60) return `azul/violeta RGB (C* ${C.toFixed(0)})`;
  if (H >= 170 && H < 260 && L > 75 && C > 32) return `cian claro brillante`;
  return null;
}

// ---------- reglas ----------
const HEX = /^#[0-9A-F]{6}$/;
const fmt = (n: number, d = 2) => n.toFixed(d);
let fails = 0;
const ids = new Set<string>();
const rows: string[][] = [];
const problems: string[] = [];
for (const p of PALETTES) {
  const errs: string[] = [];
  if (ids.has(p.id)) errs.push('id repetido'); ids.add(p.id);
  if (!PALETTE_GROUPS.includes(p.group)) errs.push(`grupo desconocido «${p.group}»`);
  if (p.colors.length !== 5) errs.push(`${p.colors.length} colores`);
  for (const c of p.colors) if (!HEX.test(c)) errs.push(`hex inválido ${c}`);
  if (errs.length) { problems.push(`${p.id}: ${errs.join('; ')}`); fails++; continue; }
  const s = [...p.colors].sort((a, b) => lum(a) - lum(b));
  const [dk, m1, m2, m3, lt] = s, mids = [m1, m2, m3];
  if (lum(dk) > 0.08) errs.push(`oscuro ${dk} lum ${fmt(lum(dk), 3)} > 0,08`);
  if (lum(lt) < 0.7) errs.push(`claro ${lt} lum ${fmt(lum(lt), 3)} < 0,70`);
  const cDL = contrast(dk, lt);
  if (cDL < 7) errs.push(`oscuro/claro ${fmt(cDL)}:1 < 7`);
  const dEs = [dE2000(m1, m2), dE2000(m1, m3), dE2000(m2, m3)];
  const minDE = Math.min(...dEs);
  if (minDE < 12) errs.push(`medios parecidos ΔE ${fmt(minDE, 1)} < 12`);
  const midC = mids.map((m) => Math.max(contrast(m, dk), contrast(m, lt)));
  mids.forEach((m, i) => { if (midC[i] < 3) errs.push(`${m} solo ${fmt(midC[i])}:1`); });
  const midL = mids.map((m) => lab(m)[0]);
  mids.forEach((m, i) => { if (midL[i] < 35) errs.push(`${m} L* ${fmt(midL[i], 0)} < 35 (se empasta)`); });
  for (const c of s) { const g = outOfGamut(c); if (g) errs.push(`${c} fuera de gama: ${g}`); }
  // aviso (no falla): texto sobre un medio con poca diferencia de claridad (regla 6 del brief pide ΔL* ≥ 50)
  const dLs = mids.map((m) => Math.max(Math.abs(lab(m)[0] - lab(dk)[0]), Math.abs(lab(m)[0] - lab(lt)[0])));
  const warn = dLs.some((d) => d < 40) ? ' (aviso ΔL*<40)' : '';
  if (errs.length) { fails++; problems.push(`${p.id}: ${errs.join('; ')}`); }
  rows.push([
    p.group, p.id, fmt(lum(dk), 3), fmt(lum(lt), 3), fmt(cDL, 1), midC.map((c) => fmt(c, 1)).join('/'),
    fmt(minDE, 1), midL.map((l) => fmt(l, 0)).join('/'), dLs.map((d) => fmt(d, 0)).join('/'), errs.length ? 'FALLA' : 'ok' + warn,
  ]);
}
const head = ['grupo', 'id', 'lumOsc', 'lumClaro', 'osc/cla', 'contraste medios', 'ΔEmín', 'L* medios', 'ΔL* texto', ''];
const widths = head.map((h, i) => Math.max(h.length, ...rows.map((r) => r[i].length)));
const line = (r: string[]) => r.map((c, i) => c.padEnd(widths[i])).join('  ');
console.log(line(head)); console.log(widths.map((w) => '-'.repeat(w)).join('  '));
for (const r of rows) console.log(line(r));
const byGroup = PALETTE_GROUPS.map((g) => `${g} ${PALETTES.filter((p) => p.group === g).length}`).join(' · ');
console.log(`\n${PALETTES.length} paletas — ${byGroup}`);
if (PALETTES.length < 32) { problems.push(`solo ${PALETTES.length} paletas (mín. 32)`); fails++; }
for (const g of PALETTE_GROUPS) if (!PALETTES.some((p) => p.group === g)) { problems.push(`grupo vacío ${g}`); fails++; }
if (problems.length) { console.log('\nProblemas:'); for (const p of problems) console.log('  ✗ ' + p); }
else console.log('Todas las reglas duras pasan ✓');

// ---------- hoja de muestras ----------
const ai = process.argv.indexOf('--png');
if (ai >= 0) {
  const out = resolve(process.argv[ai + 1] ?? join(root, '.render/paletas.png'));
  const { createCanvas, GlobalFonts } = await import('@napi-rs/canvas');
  GlobalFonts.registerFromPath(join(root, 'node_modules/@fontsource/archivo-black/files/archivo-black-latin-400-normal.woff2'), 'Archivo Black');
  GlobalFonts.registerFromPath(join(root, 'node_modules/@fontsource/jetbrains-mono/files/jetbrains-mono-latin-400-normal.woff2'), 'JetBrains Mono');
  // simulación burda de inyección en papel: blanco del papel, negro no tan negro, ganancia de punto en medios
  const printed = (h: string) => {
    const [r, g, b] = hexRgb(h).map((c) => c / 255);
    const f = (c: number) => Math.round(255 * (0.1 + 0.85 * c ** 1.25));
    const [R, G, B] = [f(r), f(g), f(b)];
    const m = (R + G + B) / 3, k = 0.88; // pierde algo de saturación
    return `rgb(${Math.round(m + (R - m) * k)},${Math.round(m + (G - m) * k)},${Math.round(m + (B - m) * k)})`;
  };
  const COLS = 2, RH = 132, CW = 980, W = COLS * CW, H = Math.ceil(PALETTES.length / COLS) * RH + 20;
  const cv = createCanvas(W, H), x = cv.getContext('2d');
  x.fillStyle = '#E9E6E0'; x.fillRect(0, 0, W, H);
  PALETTES.forEach((p, i) => {
    const ox = (i % COLS) * CW + 16, oy = Math.floor(i / COLS) * RH + 14;
    const s = [...p.colors].sort((a, b) => lum(a) - lum(b));
    const [dk, , , , lt] = s;
    x.fillStyle = '#222'; x.font = '15px "Archivo Black"'; x.fillText(`${p.name}`, ox, oy + 12);
    x.font = '11px "JetBrains Mono"'; x.fillStyle = '#555'; x.fillText(`${p.group} · ${p.id}`, ox, oy + 26);
    s.forEach((c, j) => {
      x.fillStyle = c; x.fillRect(ox + j * 34, oy + 34, 34, 40);
      x.fillStyle = printed(c); x.fillRect(ox + j * 34, oy + 76, 34, 22);
    });
    x.fillStyle = '#555'; x.font = '10px "JetBrains Mono"'; x.fillText('pantalla / impreso aprox.', ox, oy + 112);
    // botones: cada medio como fondo; texto en el extremo con más contraste, aro en el siguiente medio,
    // y un botón con fondo oscuro y otro con fondo claro (variante invertida)
    const buttons: [string, string, string][] = [
      ...[1, 2, 3].map((j) => { const bg = s[j]; const ink = contrast(bg, dk) >= contrast(bg, lt) ? dk : lt; return [bg, ink, s[(j % 3) + 1]] as [string, string, string]; }),
      [dk, lt, s[2]], [lt, dk, s[3]],
    ];
    buttons.forEach(([bg, ink, ring], j) => {
      const cx = ox + 230 + j * 148 + 56, cy = oy + 56, R = 54;
      x.save(); x.beginPath(); x.arc(cx, cy, R, 0, Math.PI * 2); x.clip();
      x.fillStyle = bg; x.fillRect(cx - R, cy - R, 2 * R, 2 * R);
      x.lineWidth = 9; x.strokeStyle = ring; x.beginPath(); x.arc(cx, cy, R - 12, 0, Math.PI * 2); x.stroke();
      x.fillStyle = ring; x.beginPath(); x.arc(cx, cy + 22, 9, 0, Math.PI * 2); x.fill();
      x.fillStyle = ink; x.font = '27px "Archivo Black"'; x.textAlign = 'center'; x.fillText('KUSI', cx, cy + 6);
      x.font = '10px "Archivo Black"'; x.fillText('ya fue', cx, cy - 22);
      x.restore(); x.textAlign = 'left';
      x.fillStyle = printed(bg); x.fillRect(cx - R, oy + 114, 2 * R, 5);
    });
  });
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, cv.toBuffer('image/png'));
  console.log(`\nPNG: ${out}`);
}
process.exit(fails ? 1 : 0);
