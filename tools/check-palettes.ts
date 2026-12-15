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

// las mismas cuentas que usa el editor para las paletas propias
const { contrast, deltaE, hex: hexRgb, lab, luminance: lum } = (await import(pathToFileURL(join(root, 'src/lib/botones/color.ts')).href)) as typeof import('../src/lib/botones/color');
const { dull, faults } = (await import(pathToFileURL(join(root, 'src/lib/botones/armonia.ts')).href)) as typeof import('../src/lib/botones/armonia');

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
  errs.push(...faults(s));
  for (const c of s) { const why = dull(c); if (why) errs.push(`${c} se apaga al imprimir (${why})`); }
  const cDL = contrast(dk, lt);
  const minDE = Math.min(deltaE(m1, m2), deltaE(m1, m3), deltaE(m2, m3));
  const midC = mids.map((m) => Math.max(contrast(m, dk), contrast(m, lt)));
  const midL = mids.map((m) => lab(m)[0]);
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
