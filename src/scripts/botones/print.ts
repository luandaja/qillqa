// Imprimir: copias por botón, vista de las hojas, PDF A4, corte Cricut y PNG.
import { SHAPES, heartMargin, print, setHeartMargin, shapeClass, shapePath, type ShapeId } from '../../lib/botones/config';
import { paint, type Design } from '../../lib/botones/model';
import { cricutDownload, cutDownload, drawSheet, perCricut, perSheet, sheetsOf, sheetsPdf, type Press, type Stamp } from '../../lib/botones/sheet';
import { pngWithDpi } from '../../lib/print/png';
import { S, buttons, commit, emit, downloadBlob, ensureFonts, ensurePhotos, esc, on, removeWithUndo, sources, toBlob } from './state';
import { thumb } from './thumbs';
import * as store from '../../lib/botones/store';

const $ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => r.querySelector<T>(s)!;
const dlg = $<HTMLDialogElement>('[data-print]');
let kind: ShapeId = 'square';
let page = 0;

const PRESS_KEY = 'qillqa:botones:hoja';
const press: Press = { cut: true, tone: true, fold: true, safe: false, shift: [0, 0], ...JSON.parse(localStorage.getItem(PRESS_KEY) ?? '{}') };

const listOf = () => buttons().filter((x) => x.shape === kind && x.qty > 0);
const stampsOf = (list: Design[]): Stamp[] =>
  list.flatMap((x) => Array.from({ length: x.qty }, () => ({ shape: SHAPES[x.shape], paint: (ctx: CanvasRenderingContext2D, s: number) => paint(ctx, x, s, sources) })));
const FILE: Record<ShapeId, string> = { square: 'cuadrados', round: 'circulares-58', round37: 'circulares-37', round25: 'circulares-25', heart: 'corazones' };
const fileBase = () => `qillqa-botones-${FILE[kind]}`;

export function openPrint() {
  kind = S.d.shape;
  page = 0;
  // una hoja por forma: solo salen las formas que tienen botones (y la del abierto)
  const used = new Set([kind, ...buttons().map((x) => x.shape)]);
  dlg.querySelectorAll<HTMLInputElement>('[name="hoja-forma"]').forEach((r) => {
    r.checked = r.value === kind;
    r.closest('label')!.hidden = !used.has(r.value as ShapeId);
  });
  $<HTMLInputElement>('[data-heart-margin]', dlg).value = String(heartMargin());
  dlg.querySelectorAll<HTMLInputElement>('[data-press]').forEach((el) => {
    const k = el.dataset.press!;
    if (k === 'x' || k === 'y') el.value = String(press.shift[k === 'x' ? 0 : 1]);
    else el.checked = press[k as 'cut' | 'tone' | 'fold' | 'safe'];
  });
  void ensurePhotos(buttons()).then(draw);
  draw();
  dlg.showModal();
}

function draw() {
  idsShown = idsNow();
  $('[data-heart-cut]', dlg).hidden = kind !== 'heart';
  const all = buttons().filter((x) => x.shape === kind);
  const list = $('[data-print-list]', dlg);
  list.innerHTML = '';
  for (const x of all.sort((a, b) => b.updated - a.updated)) {
    const li = document.createElement('li');
    li.className = 'copia';
    const pic = thumb(x, 40);
    pic.className = shapeClass(x.shape);
    li.innerHTML = `<span class="copia-nombre">${esc(x.name)}</span>
      <span class="paso"><button type="button" data-step="-1" aria-label="Una copia menos de ${esc(x.name)}">−</button>
      <input type="number" min="0" max="240" value="${x.qty}" inputmode="numeric" aria-label="Copias de ${esc(x.name)}" />
      <button type="button" data-step="1" aria-label="Una copia más de ${esc(x.name)}">+</button></span>
      <button type="button" class="copia-quitar" data-remove aria-label="Borrar ${esc(x.name)}" title="Borrar este botón"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 4.5h10M6.5 4.5V3h3v1.5M4.5 4.5l.6 8.5h5.8l.6-8.5"/></svg></button>`;
    li.querySelector('[data-remove]')!.addEventListener('click', () => void removeWithUndo([x.id], `«${x.name}»`));
    li.prepend(pic);
    const input = li.querySelector('input')!;
    const setQty = (n: number) => {
      x.qty = Math.max(0, Math.min(240, Math.round(n) || 0));
      input.value = String(x.qty);
      if (x.id === S.d.id) commit(`qty:${x.id}`);
      else { x.updated = Date.now(); void store.putDesign(x); }
      sheet();
    };
    input.addEventListener('input', () => setQty(Number(input.value)));
    li.querySelectorAll<HTMLButtonElement>('[data-step]').forEach((b) => b.addEventListener('click', () => setQty(x.qty + Number(b.dataset.step))));
    list.append(li);
  }
  $('[data-print-empty]', dlg).hidden = all.length > 0;
  sheet();
}

let timer = 0;
function sheet() {
  clearTimeout(timer);
  // copias por forma en las pestañas: con medidas mezcladas se ve qué falta imprimir
  dlg.querySelectorAll<HTMLInputElement>('[name="hoja-forma"]').forEach((r) => {
    const n = buttons().filter((x) => x.shape === r.value).reduce((s, x) => s + x.qty, 0);
    r.closest('label')!.querySelector('[data-count]')!.textContent = n ? String(n) : '';
  });

  timer = window.setTimeout(async () => {
    const stamps = stampsOf(listOf());
    const per = perSheet(SHAPES[kind]);
    const sheets = sheetsOf(stamps, per);
    page = Math.min(page, Math.max(0, sheets.length - 1));
    const total = stamps.length;
    $('[data-print-tally]', dlg).textContent = total
      ? `${total} ${total === 1 ? 'botón' : 'botones'} · ${sheets.length} ${sheets.length === 1 ? 'hoja' : 'hojas'} de ${per}`
      : 'Pon copias en algún botón.';
    $('[data-print-page]', dlg).textContent = sheets.length > 1 ? `Hoja ${page + 1} de ${sheets.length}` : '';
    $<HTMLButtonElement>('[data-page="-1"]', dlg).disabled = page === 0;
    $<HTMLButtonElement>('[data-page="1"]', dlg).disabled = page >= sheets.length - 1;
    dlg.querySelectorAll<HTMLButtonElement>('[data-pdf], [data-svg], [data-cricut]').forEach((b) => (b.disabled = !total));
    const missing = total % per ? per - (total % per) : 0;
    $('[data-fill-hint]', dlg).textContent = missing ? `Caben ${missing} más en la última hoja.` : '';
    const cricut = Math.ceil(total / perCricut(SHAPES[kind]));
    $('[data-cricut-tally]', dlg).textContent = total
      ? `Para Cricut: ${cricut} ${cricut === 1 ? 'imagen' : 'imágenes'} de hasta ${perCricut(SHAPES[kind])} botones.`
      : '';
    const c = $<HTMLCanvasElement>('[data-sheet]', dlg);
    const dpr = window.devicePixelRatio || 1;
    const w = c.clientWidth || 360;
    c.width = Math.round(w * dpr);
    c.height = Math.round(((w * print.paper.height) / print.paper.width) * dpr);
    await drawSheet(c.getContext('2d')!, sheets[page] ?? [], c.width / print.paper.width, { ...press, tone: false });
  }, 80);
}

// al borrar o recuperar un botón con el diálogo abierto
// (solo si cambió qué botones hay: cambiar copias también avisa y no debe robar el foco)
const idsNow = () => buttons().map((x) => x.id).sort().join();
let idsShown = '';
on('library', () => { if (dlg.open && idsNow() !== idsShown) draw(); });

dlg.addEventListener('change', (e) => {
  const el = e.target as HTMLInputElement;
  if (el.name === 'hoja-forma') { kind = el.value as ShapeId; page = 0; draw(); }
});
dlg.querySelectorAll<HTMLInputElement>('[data-press]').forEach((el) => el.addEventListener('input', () => {
  const k = el.dataset.press!;
  if (k === 'x' || k === 'y') {
    const v = Math.max(-print.reach, Math.min(print.reach, Number(el.value) || 0));
    press.shift = k === 'x' ? [v, press.shift[1]] : [press.shift[0], v];
  } else press[k as 'cut' | 'tone' | 'fold' | 'safe'] = el.checked;
  localStorage.setItem(PRESS_KEY, JSON.stringify(press));
  sheet();
}));
$<HTMLInputElement>('[data-heart-margin]', dlg).addEventListener('change', (e) => {
  const el = e.target as HTMLInputElement;
  setHeartMargin(Number(el.value.replace(',', '.')));
  el.value = String(heartMargin());
  sheet();
  emit('change'); // el lienzo y las miniaturas usan el corte nuevo
});
dlg.querySelectorAll<HTMLButtonElement>('[data-page]').forEach((b) => b.addEventListener('click', () => { page += Number(b.dataset.page); sheet(); }));

$('[data-fill]', dlg).addEventListener('click', () => {
  const per = perSheet(SHAPES[kind]);
  const total = listOf().reduce((s, x) => s + x.qty, 0);
  const target = S.d.shape === kind ? S.d : buttons().find((x) => x.shape === kind);
  if (!target) return;
  target.qty += (per - (total % per)) % per || per;
  if (target === S.d) commit();
  draw();
});

const busy = async (btn: HTMLButtonElement, label: string, job: () => Promise<void>) => {
  const before = btn.textContent;
  btn.disabled = true;
  btn.textContent = label;
  try { await job(); } catch (err) { console.error(err); alert('El navegador no pudo crear el archivo. Prueba desde la computadora.'); }
  btn.textContent = before;
  btn.disabled = false;
};
const ready = async (list: Design[]) => { await ensurePhotos(list); await ensureFonts(list); await document.fonts.ready; };

$('[data-pdf]', dlg).addEventListener('click', (e) => busy(e.currentTarget as HTMLButtonElement, 'Armando hojas…', async () => {
  const list = listOf();
  await ready(list);
  downloadBlob(await sheetsPdf(stampsOf(list), press), `${fileBase()}.pdf`);
}));
$('[data-svg]', dlg).addEventListener('click', () => {
  const { name, blob } = cutDownload(stampsOf(listOf()), press.shift, fileBase());
  downloadBlob(blob, name);
});

$('[data-cricut]', dlg).addEventListener('click', (e) => busy(e.currentTarget as HTMLButtonElement, 'Creando…', async () => {
  const list = listOf();
  await ready(list);
  const { name, blob } = await cricutDownload(stampsOf(list), press, fileBase());
  downloadBlob(blob, name);
}));

/** PNG a 300 dpi del botón abierto. */
export async function downloadPng() {
  await ready([S.d]);
  const sh = SHAPES[S.d.shape];
  const { side } = sh;
  const scale = print.dpi / print.inch;
  const c = Object.assign(document.createElement('canvas'), { width: Math.round(side * scale), height: Math.round(side * scale) });
  const ctx = c.getContext('2d')!;
  ctx.beginPath(); shapePath(ctx, sh, side, c.width / 2, c.width / 2, scale); ctx.clip();
  paint(ctx, S.d, scale, sources);
  const slug = S.d.name.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'boton';
  const png = pngWithDpi(new Uint8Array(await (await toBlob(c, 'image/png')).arrayBuffer()), print.dpi);
  downloadBlob(new Blob([png as BlobPart], { type: 'image/png' }), `${slug}.png`);
}
$('[data-png]', dlg).addEventListener('click', (e) => busy(e.currentTarget as HTMLButtonElement, 'Creando…', downloadPng));
