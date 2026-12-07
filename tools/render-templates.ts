// Dibuja plantillas en PNG (hoja de contactos) con el mismo motor del editor, sin navegador.
//   pnpm tsx tools/render-templates.ts [carpeta-o-archivo ...] [--out ruta.png] [--shape square|round|round37|round25|heart|both|all] [--size 260] [--full]
// Sin archivos: todas las plantillas de src/lib/botones/templates/<carpeta>/ (cada una en las formas donde funciona
// que estén en --shape; «both» = cuadrado y 58, «all» = todas). También: --motifs (muestra fondos y figuras),
// --frames (cada marco en cuadrado y círculo; --gap top|bottom|both para ver el tramo liso; --only id,id),
// --assets (botones de muestra con emoji, stickers teñidos, banderas e ilustraciones de public/botones/assets).
// Las capas `asset:<file>` se cargan de public/botones/assets (con su tinte y filtro); las fotos quedan vacías.
import { createCanvas, GlobalFonts, loadImage, type SKRSContext2D } from '@napi-rs/canvas';
import { readdirSync, readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const root = resolve(import.meta.dirname, '..');
const nm = (p: string) => join(root, 'node_modules', p);

// el motor usa document.createElement('canvas') para medir texto y filtrar fotos
(globalThis as any).document = { createElement: () => createCanvas(1, 1) };

const FONTS: [string, string][] = [
  ['@fontsource/anton/files/anton-latin-400-normal.woff2', 'Anton'],
  ['@fontsource/archivo-black/files/archivo-black-latin-400-normal.woff2', 'Archivo Black'],
  ['@fontsource/rubik-mono-one/files/rubik-mono-one-latin-400-normal.woff2', 'Rubik Mono One'],
  ['@fontsource-variable/fraunces/files/fraunces-latin-wght-normal.woff2', 'Fraunces Variable'],
  ['@fontsource/dm-serif-display/files/dm-serif-display-latin-400-normal.woff2', 'DM Serif Display'],
  ['@fontsource/pacifico/files/pacifico-latin-400-normal.woff2', 'Pacifico'],
  ['@fontsource-variable/caveat/files/caveat-latin-wght-normal.woff2', 'Caveat Variable'],
  ['@fontsource-variable/bricolage-grotesque/files/bricolage-grotesque-latin-wght-normal.woff2', 'Bricolage Grotesque Variable'],
  ['@fontsource/jetbrains-mono/files/jetbrains-mono-latin-400-normal.woff2', 'JetBrains Mono'],
  ['@fontsource/jetbrains-mono/files/jetbrains-mono-latin-700-normal.woff2', 'JetBrains Mono'],
];
for (const [file, family] of FONTS) GlobalFonts.registerFromPath(nm(file), family);
// fuentes que agreguen después: cualquier @fontsource que esté en model.FONTS con archivo latin-400 o latin-wght
const model = await import(pathToFileURL(join(root, 'src/lib/botones/model.ts')).href);
const assets = await import(pathToFileURL(join(root, 'src/lib/botones/assets.ts')).href);
const { SHAPES, shapePath } = await import(pathToFileURL(join(root, 'src/lib/botones/config.ts')).href);
for (const f of model.FONTS as { family: string; pkg?: string }[]) {
  if (FONTS.some(([, fam]) => fam === f.family) || !f.pkg) continue;
  const dir = nm(`${f.pkg}/files`);
  const file = readdirSync(dir).find((n) => /-latin-(400|wght)-normal\.woff2$/.test(n));
  if (file) GlobalFonts.registerFromPath(join(dir, file), f.family);
}

const args = process.argv.slice(2);
const flag = (k: string) => { const i = args.indexOf(k); return i >= 0 ? args[i + 1] : undefined; };
const out = resolve(flag('--out') ?? join(root, '.render/plantillas.png'));
const which = flag('--shape') ?? 'both';
const size = Number(flag('--size') ?? 260);
const full = args.includes('--full');
const files = args.filter((a, i) => !a.startsWith('--') && !['--out', '--shape', '--size', '--gap', '--only'].includes(args[i - 1]));

type Item = { label: string; design: any };
const items: Item[] = [];
const shapes = which === 'both' ? ['square', 'round'] : which === 'all' ? Object.keys(SHAPES) : [which];
const mark = (s: string) => ({ square: '□', round: '○58', round37: '○37', round25: '○25', heart: '♡' })[s] ?? s;

if (args.includes('--assets')) {
  // muestras con la API de plantillas: kit.asset(file, size, { tint, x, y, rot… })
  const kit = await import(pathToFileURL(join(root, 'src/lib/botones/templates/kit.ts')).href);
  const { asset, text, arc, bg, dims } = kit;
  const samples: [string, (s: string) => { bg: any; layers: any[] }][] = [
    ['emoji llama + arco', (s) => ({ bg: bg({ a: '#f4cc2e' }), layers: [asset('emoji/llama.svg', dims(s).F * 0.55, { y: 2 }), arc(s, 'CUSCO 2026', 'top', { font: 'Archivo Black', color: '#18211d' })] })],
    ['sticker teñido', (s) => ({ bg: bg({ a: '#18211d' }), layers: [asset('corazon-icono', dims(s).F * 0.5, { tint: '#b3124c', y: -3 }), text('te quiero', { font: 'Pacifico', size: 6, y: 14, color: '#f6dbe3' })] })],
    ['sticker sin tinte', (s) => ({ bg: bg({ a: '#f6dbe3' }), layers: [asset('iconos/estrella-icono.svg', dims(s).F * 0.6)] })],
    ['bandera Perú', (s) => ({ bg: bg({ a: '#efe4c8' }), layers: [asset('banderas/peru.svg', dims(s).F * 0.7, { y: -4 }), text('¡FELICES FIESTAS!', { font: 'Anton', size: 5, y: 15, color: '#d91023' })] })],
    ['doodle', (s) => ({ bg: bg({ a: '#c0e2c7' }), layers: [asset('doodles/perrito.svg', dims(s).F * 0.85, { y: 3 }), text('guau', { font: 'Titan One', size: 7, y: -16, color: '#18211d' })] })],
    ['emojis + filtro BN', (s) => ({ bg: bg({ kind: 'pattern', a: '#2e3b7c', b: '#f6dbe3', pattern: 'lunares', tile: 9 }), layers: [
      asset('torta', 22, { x: -9, y: 2 }), asset('globo', 16, { x: 12, y: -8, rot: 12 }),
      { ...asset('confeti', 14, { x: 11, y: 10 }), filter: { ...model.newFilter(), mode: 'bn' } },
    ] })],
    ['icono girado + espejo', (s) => ({ bg: bg({ kind: 'gradient', a: '#f4cc2e', b: '#e5762c', angle: 160 }), layers: [asset('cohete-icono', dims(s).F * 0.5, { tint: '#ffffff', rot: -20, flip: true })] })],
    ['bandera orgullo', (s) => ({ bg: bg({ a: '#18211d' }), layers: [asset('orgullo', dims(s).F * 0.6, { rot: -8 })] })],
  ];
  for (const [label, make] of samples) for (const s of shapes) items.push({ label: `${label}${shapes.length > 1 ? ` (${mark(s)})` : ''}`, design: { shape: s, ...make(s) } });
} else if (args.includes('--frames')) {
  // muestra: fondo claro liso y un texto centrado en la ventana, para ver el marco tal cual
  const gap = flag('--gap');
  const only = flag('--only')?.split(',');
  for (const id of Object.keys(model.FRAMES)) {
    if (only && !only.includes(id)) continue;
    for (const s of shapes) {
      const frame = model.newFrame(id, gap ? { gap } : {});
      const win = model.frameWindow(s, frame);
      const t = { ...model.newText('HOLA'), font: 'Anton', size: Math.min(win.w, win.h) * 0.34, color: '#18211d', x: win.x, y: win.y };
      const layers: any[] = [t];
      if (gap && model.FRAMES[id].gap) {
        const w = model.frameWidth(s, frame), R = SHAPES[s].face / 2, mid = R - w / 2;
        const size = Math.max(3.5, (w - 2.4) / 0.72);
        const style = { font: 'Archivo Black', size, color: model.frameInk(frame) === '#000000' ? '#18211d' : model.frameInk(frame), spacing: 0.4 };
        for (const where of ['top', 'bottom']) {
          if (gap !== 'both' && gap !== where) continue;
          const up = where === 'top';
          layers.push(SHAPES[s].round
            ? { ...model.newText(up ? 'ARRIBA' : 'ABAJO'), ...style, curve: (up ? 1 : -1) * (model.CURVE_K / mid), y: up ? -mid : mid }
            : { ...model.newText(up ? 'ARRIBA' : 'ABAJO'), ...style, y: up ? -mid : mid });
        }
      }
      items.push({
        label: `${id} · ${model.FRAMES[id].label}`,
        design: { shape: s, bg: { kind: 'solid', a: '#ece6d6', b: '#000', angle: 90, pattern: 'rombos', tile: 8 }, layers, frame },
      });
    }
  }
} else if (args.includes('--motifs')) {
  const sq = 'square';
  const back = (bg: any) => ({ kind: 'pattern', a: '#b3124c', b: '#f6dbe3', angle: 90, pattern: 'rombos', tile: 8, ...bg });
  // centro de la pieza: una cruz fina para ver que cada motivo queda centrado
  const mark = () => [
    { ...model.newShape('rect', 6, '#18211d'), h: 0.2, name: 'x' },
    { ...model.newShape('rect', 6, '#18211d'), w: 0.2, h: 6, name: 'y' },
  ];
  for (const p of Object.keys(model.PATTERNS)) {
    const c = model.PATTERNS_C.includes(p) ? { c: '#f4cc2e' } : {};
    items.push({ label: `fondo: ${p}`, design: { shape: sq, bg: back({ pattern: p, ...c }), layers: mark() } });
  }
  // variantes: tamaño, giro, tercer color, opacidad y textura
  const variants: [string, any][] = [
    ['lunares t5', { pattern: 'lunares', tile: 5, a: '#18211d', b: '#f4cc2e' }],
    ['cuadros t14 rot45', { pattern: 'cuadros', tile: 14, rot: 45, a: '#18211d', b: '#ffffff' }],
    ['diagonal t6 rot90', { pattern: 'diagonal', tile: 6, rot: 90, a: '#2e3b7c', b: '#c0e2c7' }],
    ['rayos t5', { pattern: 'rayos', tile: 5, a: '#f4cc2e', b: '#e5762c' }],
    ['rayos t14 rot10', { pattern: 'rayos', tile: 14, rot: 10, a: '#ffffff', b: '#2e3b7c' }],
    ['semitono rot-90', { pattern: 'semitono', rot: -90, a: '#18211d', b: '#f6dbe3' }],
    ['escoces sin c', { pattern: 'escoces', a: '#25594b', b: '#efe4c8', tile: 10 }],
    ['escoces t14', { pattern: 'escoces', a: '#b3124c', b: '#18211d', c: '#f4cc2e', tile: 14 }],
    ['flores sin c t12', { pattern: 'flores', a: '#ffffff', b: '#25594b', tile: 12 }],
    ['confeti sin c t5', { pattern: 'confeti', a: '#2e3b7c', b: '#ffffff', tile: 5 }],
    ['tocapu sin c t12', { pattern: 'tocapu', a: '#b3124c', b: '#efe4c8', tile: 12 }],
    ['kene t14', { pattern: 'kene', a: '#18211d', b: '#efe4c8', tile: 14 }],
    ['escamas t5', { pattern: 'escamas', a: '#25594b', b: '#c0e2c7', tile: 5 }],
    ['ondas t14 rot30', { pattern: 'ondas', tile: 14, rot: 30, a: '#2e3b7c', b: '#ffffff' }],
    ['estrellas alpha.3', { pattern: 'estrellas', alpha: 0.3, a: '#18211d', b: '#f4cc2e' }],
    ['zigzag grain.8', { pattern: 'zigzag', grain: 0.8 }],
    ['liso grain1', { kind: 'solid', a: '#2e3b7c', grain: 1 }],
    ['grada t14', { pattern: 'grada', tile: 14 }],
  ];
  for (const [label, bg] of variants) items.push({ label, design: { shape: sq, bg: back(bg), layers: mark() } });
  const plain = { kind: 'solid', a: '#eceee8', b: '#000', angle: 90, pattern: 'rombos', tile: 8 };
  for (const f of Object.keys(model.FIGURES)) {
    const s = model.newShape(f, 36, '#18211d');
    items.push({ label: `figura: ${f}`, design: { shape: sq, bg: plain, layers: [s] } });
  }
  const fig = (label: string, f: string, o: any) =>
    items.push({ label, design: { shape: sq, bg: plain, layers: [{ ...model.newShape(f, 36, '#18211d'), ...o }] } });
  fig('costura dash1', 'circle', { filled: false, stroke: 0.8, dash: 1.2, strokeColor: '#b3124c' });
  fig('ticket dash.1 + relleno', 'ticket', { fill: '#f4cc2e', stroke: 0.6, dash: 0.1, strokeColor: '#18211d', w: 40, h: 24 });
  fig('sello borde', 'sello', { fill: '#b3124c', stroke: 1, strokeColor: '#18211d' });
  fig('degradado', 'estallido', { gradient: true, fill: '#f4cc2e', fill2: '#e5762c' });
  fig('estallido p12 i.6', 'estallido', { points: 12, inner: 0.6 });
  fig('star p8 i.7', 'star', { points: 8, inner: 0.7 });
  fig('sello p24 i.92', 'sello', { points: 24, inner: 0.92 });
  fig('flor p8', 'flor', { points: 8 });
  fig('margarita p24 i.4', 'margarita', { points: 24, inner: 0.4 });
  fig('arcoiris i.8', 'arcoiris', { inner: 0.8 });
  fig('laurel borde', 'laurel', { filled: false, stroke: 0.4 });
  fig('nube borde', 'nube', { fill: '#ffffff', stroke: 1, strokeColor: '#18211d' });
  fig('cinta ancha', 'cinta', { fill: '#b3124c', w: 46, h: 14 });
  // fuentes y sombras de texto
  for (const f of model.FONTS) {
    const t = { ...model.newText('Ñandú 32'), font: f.family, weight: f.weights[f.weights.length - 1], size: 7, color: '#18211d' };
    items.push({ label: `fuente: ${f.label}`, design: { shape: sq, bg: { ...plain, a: '#ffffff' }, layers: [t] } });
  }
  const tx = (label: string, o: any) => items.push({ label, design: { shape: sq, bg: { ...plain, a: '#f4cc2e' }, layers: [{ ...model.newText('Hola'), font: 'Titan One', size: 12, color: '#b3124c', ...o }] } });
  tx('sombra nítida 1,1', { shadowX: 1, shadowY: 1, shadowBlur: 0, shadowColor: '#2e3b7c' });
  tx('sombra x-.8 blur1', { shadowX: -0.8, shadowY: 0.8, shadowBlur: 1, shadowColor: '#18211d' });
  tx('sombra + borde', { shadowX: 1.2, shadowY: 1.2, shadowBlur: 0, outline: 0.6, outlineColor: '#ffffff', shadowColor: '#18211d' });
  tx('sombra antigua 0.8', { shadow: 0.8, shadowColor: '#000000' });
} else {
  const { loadTemplates } = await import(pathToFileURL(join(root, 'tools/load-templates.ts')).href);
  const { build, fitsOf } = await import(pathToFileURL(join(root, 'src/lib/botones/templates/engine.ts')).href);
  for (const t of await loadTemplates(files)) {
    for (const s of shapes.filter((x: string) => fitsOf(t).includes(x))) {
      items.push({ label: `${t.id} · ${t.name}${shapes.length > 1 ? ` (${mark(s)})` : ''}`, design: { shape: s, ...build(t, s) } });
    }
  }
}

// assets: el SVG con su tamaño puesto a 1024 px de lado largo (así se rasteriza nítido) y luego a canvas
const ASSET_PX = 1024;
const pictures = new Map<string, any>();
const refs = new Set<string>(items.flatMap(({ design }) => design.layers.filter((l: any) => l.type === 'image' && assets.isAssetRef(l.photo)).map((l: any) => l.photo)));
for (const ref of refs) {
  const file = assets.assetFile(ref);
  const a = assets.assetOf(ref);
  if (!file || !a) { console.warn(`asset desconocido: ${ref}`); continue; }
  try {
    const k = ASSET_PX / Math.max(a.w, a.h);
    const w = Math.round(a.w * k), h = Math.round(a.h * k);
    const svg = readFileSync(join(root, 'public/botones/assets', file), 'utf8')
      .replace(/<svg\b([^>]*)>/, (_m, attrs: string) => `<svg${attrs.replace(/\s(width|height)="[^"]*"/g, '')} width="${w}" height="${h}">`);
    const img = await loadImage(Buffer.from(svg));
    const c = createCanvas(w, h);
    c.getContext('2d').drawImage(img, 0, 0, w, h);
    pictures.set(ref, c);
  } catch (e) { console.warn(`no pude cargar ${ref}: ${(e as Error).message}`); }
}
const sources = {
  image: (l: any) => {
    const raw = pictures.get(l.photo);
    if (!raw) return undefined;
    const tinted = l.tint ? model.tinted(raw, l.tint) : raw;
    return model.plainFilter(l.filter) ? tinted : model.applyFilter(tinted, l.filter);
  },
};

const cols = Math.min(items.length, shapes.length === 2 && !args.includes('--motifs') ? 6 : 6);
const pad = 18, labelH = 34;
const rows = Math.ceil(items.length / cols);
const W = cols * (size + pad) + pad, H = rows * (size + pad + labelH) + pad;
const sheet = createCanvas(W, H);
const ctx = sheet.getContext('2d') as unknown as SKRSContext2D & CanvasRenderingContext2D;
ctx.fillStyle = '#25594b';
ctx.fillRect(0, 0, W, H);

items.forEach(({ label, design }, i) => {
  const x = pad + (i % cols) * (size + pad);
  const y = pad + Math.floor(i / cols) * (size + pad + labelH);
  const { side, face, round } = SHAPES[design.shape];
  // por defecto solo la cara visible (lo que se ve armado); con --full, la pieza entera con guías
  const span = full ? side : face;
  const k = size / span;
  ctx.save();
  ctx.translate(x, y);
  ctx.beginPath();
  shapePath(ctx, SHAPES[design.shape], span, size / 2, size / 2, k);
  ctx.clip();
  ctx.translate((-(side - span) / 2) * k, (-(side - span) / 2) * k);
  model.paint(ctx, design, k, sources);
  if (full) model.paintGuides(ctx, design, k);
  ctx.restore();
  ctx.fillStyle = '#e8ede6';
  ctx.font = '600 13px "JetBrains Mono"';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'top';
  ctx.fillText(label.slice(0, 38), x, y + size + 8);
});

mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, sheet.toBuffer('image/png'));
console.log(`${items.length} piezas → ${out}`);
