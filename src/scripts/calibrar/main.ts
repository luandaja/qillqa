// Calibrar: archivos de prueba, medición con foto o a mano, y guardar. El cálculo vive en lib/calibracion.
import { pagePdf } from '../../lib/botones/sheet';
import { print } from '../../lib/botones/config';
import { pngWithDpi } from '../../lib/print/png';
import {
  CRICUT, CUT_SIDE, IDENTITY, LIMITS, NONE, SHEET, at, clean, cricutMatrix, cutMatrix, isCutNeutral, isNeutral, matrixOf, measured, sheetMatrix, spills,
  type Calibration, type CutSize, type Fit, type Frame, type Matrix,
} from '../../lib/calibracion/ajuste';
import { SHEETS, RING, drawTest, punch, ringsOf, sheetNamed, squareSvg, testCutSvg, type Sheet } from '../../lib/calibracion/hoja';
import { PATCH, grayOf, readPhoto, type Close, type Trouble } from '../../lib/calibracion/foto';
import { calibration, rememberTest, saveCalibration, testCalibration } from '../../lib/calibracion/guardado';
import { describe, dateText, signed } from '../../lib/calibracion/palabras';

type Route = 'sheet' | 'cricut';
const root = document.querySelector<HTMLElement>('[data-calibra]')!;
const $ = <T extends Element = HTMLElement>(s: string, r: ParentNode = root) => r.querySelector<T>(s)!;
const $$ = <T extends Element = HTMLElement>(s: string, r: ParentNode = root) => [...r.querySelectorAll<T>(s)];
const FRAMES: Record<Route, Frame> = { sheet: SHEET, cricut: CRICUT };
const PLAIN: Record<Route, Sheet> = { sheet: sheetNamed('hoja'), cricut: sheetNamed('cricut') };
const FIXED: Record<Route, Sheet> = { sheet: sheetNamed('hoja-corregida'), cricut: sheetNamed('cricut-corregida') };

/** Lo que hay en pantalla; solo corrige descargas cuando se guarda. */
let draft = fromLink() ?? calibration();

// ── Enlace para pasar la calibración del teléfono a la computadora ──
function fromLink(): Calibration | null {
  const code = new URLSearchParams(location.hash.slice(1)).get('c');
  if (!code) return null;
  history.replaceState(null, '', location.pathname);
  try { return clean(JSON.parse(atob(code))); } catch { return null; }
}
$('[data-share]').addEventListener('click', async (e) => {
  const link = `${location.origin}${location.pathname}#c=${encodeURIComponent(btoa(JSON.stringify(calibration())))}`;
  const btn = e.currentTarget as HTMLButtonElement, before = btn.textContent;
  try { await navigator.clipboard.writeText(link); btn.textContent = 'Copiado'; setTimeout(() => (btn.textContent = before), 1800); }
  catch { prompt('Copia este enlace y ábrelo en el otro navegador:', link); }
});

// ── Archivos de prueba ──
const download = (data: BlobPart, type: string, name: string) => {
  const url = URL.createObjectURL(new Blob([data], { type }));
  Object.assign(document.createElement('a'), { href: url, download: name }).click();
  setTimeout(() => URL.revokeObjectURL(url), 10_000);
};
const drawnWith = (s: Sheet, c: Calibration): Matrix =>
  s.frame === CRICUT ? (s.corrected ? cricutMatrix(c) : IDENTITY) : (s.corrected ? sheetMatrix(c) : cutMatrix(c.cut));

async function testFile(kind: string, s: Sheet) {
  if (kind === 'square') return download(squareSvg(), 'image/svg+xml', 'qillqa-cuadrado-100mm.svg');
  const c = calibration(), name = `qillqa-prueba-${s.id}`, note = s.corrected ? `Con la corrección${c.date ? ` del ${dateText(c.date)}` : ''}` : 'Sin corregir';
  rememberTest(s.id, c);
  if (kind === 'svg') return download(testCutSvg(s, cutMatrix(c.cut)), 'image/svg+xml', `${name}-corte.svg`);
  await document.fonts.load('700 20px "Bricolage Grotesque Variable"');
  if (kind === 'pdf') return download(await pagePdf((ctx) => drawTest(ctx, s, drawnWith(s, c), note)), 'application/pdf', `${name}.pdf`);
  const k = print.dpi / print.inch, canvas = Object.assign(document.createElement('canvas'), { width: Math.round(s.size[0] * k), height: Math.round(s.size[1] * k) });
  const ctx = canvas.getContext('2d')!;
  ctx.scale(k, k);
  drawTest(ctx, s, drawnWith(s, c), note);
  punch(ctx, s);
  const blob = await new Promise<Blob | null>((done) => canvas.toBlob(done, 'image/png'));
  if (!blob) throw new Error('El navegador no pudo crear la imagen.');
  download(pngWithDpi(new Uint8Array(await blob.arrayBuffer()), print.dpi) as BlobPart, 'image/png', `${name}-ancho-${s.size[0] / 10}cm.png`);
}

// ── Foto ──
const TROUBLE: Record<Trouble, string> = {
  'sin-aros': 'No encontré los cinco aros. Que salga la hoja entera, sin reflejos ni dedos encima. Si algún hueco toca el borde de su aro, mide con regla, guarda y repite con la hoja corregida.',
  'sin-huecos': 'Veo los aros, pero no los huecos. Saca los círculos cortados y pon algo oscuro debajo de la hoja.',
  borrosa: 'La foto está borrosa o la hoja sale muy chica. Acércate hasta que la hoja llene la foto.',
};
const MAX_PHOTO = 4000;
async function pixelsOf(file: File) {
  const url = URL.createObjectURL(file), img = new Image();
  try {
    img.src = url;
    await img.decode();
    const k = Math.min(1, MAX_PHOTO / Math.max(img.naturalWidth, img.naturalHeight));
    const c = Object.assign(document.createElement('canvas'), { width: Math.round(img.naturalWidth * k), height: Math.round(img.naturalHeight * k) });
    const ctx = c.getContext('2d', { willReadFrequently: true })!;
    ctx.drawImage(img, 0, 0, c.width, c.height);
    const gray = grayOf(ctx.getImageData(0, 0, c.width, c.height));
    c.width = c.height = 0;
    return gray;
  } finally { URL.revokeObjectURL(url); }
}

async function measure(form: HTMLElement, route: Route, file: File) {
  const note = $('[data-photo-note]', form), lens = $('[data-close]', form);
  const say = (text: string, bad = false) => { note.textContent = text; note.toggleAttribute('data-bad', bad); };
  lens.hidden = true;
  say('Midiendo…');
  await new Promise((done) => setTimeout(done, 30)); // deja pintar el aviso antes del cálculo
  let gray;
  try { gray = await pixelsOf(file); } catch { return say('Este navegador no abre ese tipo de foto. Prueba con JPG o PNG.', true); }
  const r = readPhoto(gray, SHEETS);
  if (!r.ok) return say(TROUBLE[r.why], true);
  if (r.sheet.frame !== FRAMES[route]) return say(`Esa es la hoja de «${route === 'sheet' ? 'Imprimo desde Design Space' : 'Imprimo el PDF'}». Cambia de opción arriba y vuelve a elegir la foto.`, true);
  const then = testCalibration(r.sheet.id);
  const { fit, error } = measured(r.pairs, r.sheet.frame, drawnWith(r.sheet, then), route === 'sheet' ? cutMatrix(then.cut) : IDENTITY);
  const worst = Math.max(...r.pairs.map((p) => Math.hypot(p.to[0] - p.from[0], p.to[1] - p.from[1])));
  draft = clean({ ...draft, [route]: fit });
  say(r.sheet.corrected
    ? (worst <= 0.5 ? `La corrección funciona: el corte cae a ${signed(worst, 1)} mm o menos en toda la hoja.` : `Con la corrección puesta todavía se aparta hasta ${signed(worst, 1)} mm. Guarda para sumar lo que falta.`)
    : 'Listo, medí los cinco aros. Cada cuadrito muestra el centro impreso (celeste) y el del hueco (rojo).');
  if (error > 0.35) say(`${note.textContent} Los aros no coinciden entre sí (${signed(error, 1)} mm): si la hoja estaba ondulada, aplánala y repite.`, true);
  lens.replaceChildren(...r.close.map(closeUp));
  lens.hidden = false;
  fill();
}

/** Un aro de cerca, con los dos centros marcados: la prueba de que la foto se leyó bien. */
function closeUp({ pixels, ring, hole }: Close) {
  const c = Object.assign(document.createElement('canvas'), { width: pixels.w, height: pixels.h }), ctx = c.getContext('2d')!;
  const image = ctx.createImageData(pixels.w, pixels.h);
  pixels.at.forEach((v, i) => image.data.set([v, v, v, 255], i * 4));
  ctx.putImageData(image, 0, 0);
  ctx.scale(pixels.w / PATCH, pixels.h / PATCH);
  for (const [[x, y], color, reach] of [[ring, '#2aa5d8', 9], [hole, '#ff3b6b', 5]] as const) {
    Object.assign(ctx, { strokeStyle: color, lineWidth: 0.6 });
    ctx.beginPath(); ctx.moveTo(x - reach, y); ctx.lineTo(x + reach, y); ctx.moveTo(x, y - reach); ctx.lineTo(x, y + reach); ctx.stroke();
  }
  const li = document.createElement('li'), text = document.createElement('span');
  text.textContent = `${signed(Math.hypot(hole[0] - ring[0], hole[1] - ring[1]), 1)} mm`;
  li.append(c, text);
  return li;
}

// ── Números ──
const value = (el: HTMLInputElement) => (el.value.trim() === '' || !Number.isFinite(el.valueAsNumber) ? null : el.valueAsNumber);

/** Pasa el borrador a los campos (menos al que se está escribiendo). */
function fill() {
  for (const el of $$<HTMLInputElement>('[data-fit], [data-cut]')) {
    if (el === document.activeElement) continue;
    const route = el.closest<HTMLElement>('[data-route]')!.dataset.route!;
    el.value = String(route === 'cut' ? draft.cut[el.dataset.cut as keyof CutSize] : draft[route as Route][el.dataset.fit as keyof Fit]);
  }
  show();
}

function show() {
  const saved = calibration(), on = describe(saved);
  $('[data-state-text]').textContent = on ? `Calibrado${saved.date ? ` el ${dateText(saved.date)}` : ''}. ${on}` : 'Sin calibrar: los archivos salen tal cual.';
  $('[data-state]').toggleAttribute('data-on', !!on);
  $('[data-share]').hidden = $('[data-clear]').hidden = !on;
  for (const route of ['sheet', 'cricut'] as const) {
    const form = $(`[data-route="${route}"]`), f = FRAMES[route], fit = draft[route], m = matrixOf(fit, f);
    $('[data-corrected-row]', form).hidden = isNeutral(saved[route], f);
    $('[data-summary]', form).textContent = describe({ ...NONE, [route]: fit }) || 'Sin desfase: el corte cae en su sitio.';
    const warn = $('[data-warn]', form);
    warn.hidden = !spills(m, PLAIN[route].size);
    warn.textContent = 'Con esta corrección, lo que está al borde de la hoja puede salir cortado. Mejor imprime al 100 % (sin «ajustar a la página») y repite la prueba.';
    view($<HTMLCanvasElement>('[data-view]', form), PLAIN[route], m);
  }
  $('[data-summary]', $('[data-route="cut"]')).textContent = isCutNeutral(draft.cut) ? 'Corta a su medida: no hay nada que corregir.' : describe({ ...NONE, cut: draft.cut });
}

function view(canvas: HTMLCanvasElement, s: Sheet, m: Matrix) {
  const [w, h] = s.size, css = canvas.clientWidth || 380, k = (css * (devicePixelRatio || 1)) / w;
  canvas.width = Math.round(w * k); canvas.height = Math.round(h * k);
  canvas.setAttribute('aria-label', `Hoja de prueba: ${describe({ ...NONE, [s.frame === SHEET ? 'sheet' : 'cricut']: draft[s.frame === SHEET ? 'sheet' : 'cricut'] }) || 'los huecos caen en el centro de los aros.'}`);
  const ctx = canvas.getContext('2d')!;
  ctx.scale(k, k);
  drawTest(ctx, s, IDENTITY, 'Sin corregir');
  ctx.fillStyle = '#b3124c';
  for (const p of ringsOf(s)) { const [x, y] = at(m, p); ctx.beginPath(); ctx.arc(x, y, RING.hole / 2, 0, Math.PI * 2); ctx.fill(); }
}

// ── Eventos ──
for (const radio of $$<HTMLInputElement>('[name="camino"]')) radio.addEventListener('change', () => {
  for (const form of $$('[data-route]')) form.hidden = form.dataset.route !== radio.value;
  show();
});

for (const form of $$<HTMLFormElement>('[data-route]')) {
  const route = form.dataset.route as Route | 'cut';
  form.addEventListener('input', (e) => {
    const el = e.target as HTMLInputElement, v = value(el);
    if (v === null || el.type !== 'number') return;
    draft = clean(route === 'cut' ? { ...draft, cut: { ...draft.cut, [el.dataset.cut!]: v } } : { ...draft, [route]: { ...draft[route], [el.dataset.fit!]: v } });
    show();
  });
  form.addEventListener('focusout', () => requestAnimationFrame(fill)); // lo fuera de límites vuelve a su tope
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const now = new Date(), date = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
    // solo se guarda el camino que está a la vista
    draft = clean({ ...draft, date });
    saveCalibration({ ...calibration(), [route]: draft[route], date });
    fill();
    $('[data-state]').scrollIntoView({ block: 'center', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  });
  for (const btn of $$<HTMLButtonElement>('[data-file]', form)) btn.addEventListener('click', async () => {
    btn.disabled = true;
    try { await testFile(btn.dataset.file!, route === 'cut' ? PLAIN.sheet : ($<HTMLInputElement>('[data-corrected]', form).checked && !isNeutral(calibration()[route], FRAMES[route]) ? FIXED : PLAIN)[route]); }
    catch (err) { console.error(err); alert('El navegador no pudo crear el archivo. Prueba desde la computadora.'); }
    btn.disabled = false;
  });
  if (route === 'cut') continue;
  const input = $<HTMLInputElement>('[data-photo]', form), drop = $('[data-drop]', form);
  input.addEventListener('change', () => { const f = input.files?.[0]; input.value = ''; if (f) void measure(form, route, f); });
  for (const type of ['dragenter', 'dragover'] as const) drop.addEventListener(type, (e) => { e.preventDefault(); drop.toggleAttribute('data-over', true); });
  for (const type of ['dragleave', 'drop'] as const) drop.addEventListener(type, (e) => { e.preventDefault(); drop.toggleAttribute('data-over', false); });
  drop.addEventListener('drop', (e) => { const f = e.dataTransfer?.files[0]; if (f) void measure(form, route, f); });
}

$('[data-clear]').addEventListener('click', () => {
  if (!confirm('¿Quitar la calibración? Los archivos volverán a salir sin corregir.')) return;
  saveCalibration(NONE);
  draft = calibration();
  fill();
});
addEventListener('resize', show);
void document.fonts.ready.then(show);
fill();
