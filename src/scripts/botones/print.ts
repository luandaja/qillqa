// Imprimir: copias, vista de las hojas, PDF A4, corte Cricut y PNG. Botones de una misma medida, o stickers de todo tamaño.
import { SHAPES, heartMargin, print, setHeartMargin, type ShapeId } from '../../lib/botones/config';
import { areaOf, shapeOf, isButton, surfaceClass } from '../../lib/productos/superficies';
import { guideFor } from '../../lib/productos/guia';
import { review } from '../../lib/productos/revision';
import { fitted, paint, type Design } from '../../lib/botones/model';
import { isSticker, outlineOf } from '../../lib/botones/pieza';
import { cutouts, drawStickers, imagesFor, sheetsFor, stickersCut, stickersPdf, stickersPng } from '../../lib/botones/plancha';
import { cricutDownload, cutDownload, drawSheet, perCricut, perSheet, sheetsOf, sheetsPdf, type Press, type Stamp } from '../../lib/botones/sheet';
import { S, buttons, commit, emit, downloadBlob, ensurePhotos, esc, on, paperSources as sources, toast, tune } from './state';
import { busy, ready } from './downloads';
import { aspectOf } from './ops';
import { thumb } from './thumbs';
import { cricutMatrix, cutMatrix, sheetMatrix } from '../../lib/calibracion/ajuste';
import { calibration } from '../../lib/calibracion/guardado';
import { showCalibration } from './calibracion';

const $ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => r.querySelector<T>(s)!;
const dlg = $<HTMLDialogElement>('[data-print]');
/** Los stickers van todos juntos: cada uno tiene su forma y entran mezclados en la hoja. */
type Kind = ShapeId | 'sticker';
const kindOf = (d: Design): Kind | undefined => (isButton(d.shape) ? d.shape : isSticker(d.shape) ? 'sticker' : undefined);
const nameOf = (n: number) => (kind === 'sticker' ? (n === 1 ? 'sticker' : 'stickers') : n === 1 ? 'botón' : 'botones');
let kind: Kind = 'square';
let page = 0;

const PRESS_KEY = 'qillqa:botones:hoja';
const press: Press = { cut: true, tone: true, fold: true, safe: false, ...JSON.parse(localStorage.getItem(PRESS_KEY) ?? '{}') };

const ofKind = () => buttons().filter((x) => kindOf(x) === kind);
const listOf = () => ofKind().filter((x) => x.qty > 0);
const stampsOf = (list: Design[]): Stamp[] =>
  list.flatMap((x) => Array.from({ length: x.qty }, () => ({ shape: shapeOf(x.shape), paint: (ctx: CanvasRenderingContext2D, s: number) => paint(ctx, x, s, sources) })));
const FILE: Record<ShapeId, string> = { square: 'cuadrados', round: 'circulares-58', round37: 'circulares-37', round25: 'circulares-25', heart: 'corazones' };
const fileBase = () => (kind === 'sticker' ? 'qillqa-stickers' : `qillqa-botones-${FILE[kind]}`);

export function openPrint() {
  kind = kindOf(S.d) ?? kind;
  page = 0;
  // una hoja por forma: solo salen las formas que tienen botones (y la del abierto)
  const used = new Set([kind, ...buttons().map(kindOf)]);
  dlg.querySelectorAll<HTMLInputElement>('[name="hoja-forma"]').forEach((r) => {
    r.checked = r.value === kind;
    r.closest('label')!.hidden = !used.has(r.value as Kind);
  });
  $<HTMLInputElement>('[data-heart-margin]', dlg).value = String(heartMargin());
  dlg.querySelectorAll<HTMLInputElement>('[data-press]').forEach((el) => {
    const k = el.dataset.press!;
    el.checked = press[k as 'cut' | 'tone' | 'fold' | 'safe'];
  });
  showCalibration(dlg);
  void ensurePhotos(buttons()).then(draw);
  draw();
  dlg.showModal();
}

function draw() {
  idsShown = idsNow();
  $('[data-heart-cut]', dlg).hidden = kind !== 'heart';
  dlg.querySelectorAll<HTMLElement>('[data-for]').forEach((el) => (el.hidden = (el.dataset.for === 'sticker') !== (kind === 'sticker')));
  const all = ofKind();
  const list = $('[data-print-list]', dlg);
  list.innerHTML = '';
  // primero el que está abierto: es el que se vino a imprimir
  for (const x of all.sort((a, b) => Number(b === S.d) - Number(a === S.d) || b.updated - a.updated)) {
    const li = document.createElement('li');
    li.className = 'copia';
    const pic = thumb(x, 40);
    pic.className = surfaceClass(x.shape);
    li.innerHTML = `<span class="copia-nombre">${esc(x.name)}</span>
      <span class="paso"><button type="button" data-step="-1" aria-label="Una copia menos de ${esc(x.name)}">−</button>
      <input type="number" min="0" max="240" value="${x.qty}" inputmode="numeric" aria-label="Copias de ${esc(x.name)}" />
      <button type="button" data-step="1" aria-label="Una copia más de ${esc(x.name)}">+</button></span>
      <button type="button" class="copia-quitar" data-remove aria-label="Quitar ${esc(x.name)} de la hoja" title="Quitar de la hoja"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="m4 4 8 8M12 4l-8 8"/></svg></button>`;
    li.prepend(pic);
    const input = li.querySelector('input')!;
    const setQty = (n: number) => {
      x.qty = Math.max(0, Math.min(240, Math.round(n) || 0));
      input.value = String(x.qty);
      tune(x, `qty:${x.id}`, { qty: x.qty });
      mark();
      sheet();
    };
    // con 0 copias la fila se queda (se puede volver a sumar) pero se nota que no sale
    const mark = () => {
      li.classList.toggle('fuera', x.qty === 0);
      li.querySelector<HTMLButtonElement>('[data-remove]')!.disabled = x.qty === 0;
    };
    mark();
    li.querySelector('[data-remove]')!.addEventListener('click', () => { setQty(0); input.focus(); });
    input.addEventListener('input', () => setQty(Number(input.value)));
    li.querySelectorAll<HTMLButtonElement>('[data-step]').forEach((b) => b.addEventListener('click', () => setQty(x.qty + Number(b.dataset.step))));
    list.append(li);
  }
  $('[data-print-empty]', dlg).hidden = all.length > 0;
  if (kind === 'sticker') drawStickerHelp(all);
  sheet();
}

/** Lo que conviene arreglar antes de gastar papel, y los pasos. */
function drawStickerHelp(list: Design[]) {
  const said = list.filter((x) => x.qty > 0).flatMap((d) => {
    const parts = outlineOf(d, sources).loops.length, name = `«${d.name}»`;
    return [
      ...(parts > 1 ? [`${name} sale en ${parts} partes sueltas. Con un borde más ancho quedan unidas.`] : []),
      ...review(d, fitted, aspectOf).map((i) => `${name}: ${i.text}`),
    ];
  });
  $('[data-sticker-issues]', dlg).innerHTML = said.map((t) => `<li><span>${esc(t)}</span></li>`).join('');
  const area = areaOf(list[0]?.shape ?? S.d.shape);
  if (area) $('[data-sticker-steps]', dlg).innerHTML = guideFor(area, 'adhesivo').steps.map((s) => `<li>${esc(s)}</li>`).join('');
}

let timer = 0;
function sheet() {
  clearTimeout(timer);
  // copias por forma en las pestañas: con medidas mezcladas se ve qué falta imprimir
  dlg.querySelectorAll<HTMLInputElement>('[name="hoja-forma"]').forEach((r) => {
    const n = buttons().filter((x) => kindOf(x) === r.value).reduce((s, x) => s + x.qty, 0);
    r.closest('label')!.querySelector('[data-count]')!.textContent = n ? String(n) : '';
  });

  timer = window.setTimeout(async () => {
    const now = kind === 'sticker' ? stickerSheets() : buttonSheets(kind), { total, sheets, per } = now;
    page = Math.min(page, Math.max(0, sheets - 1));
    $('[data-print-tally]', dlg).textContent = total
      ? `${total} ${nameOf(total)} · ${sheets} ${sheets === 1 ? 'hoja' : 'hojas'}${per ? ` de ${per}` : ''}`
      : `Pon copias en algún ${nameOf(1)}.`;
    $('[data-print-page]', dlg).textContent = sheets > 1 ? `Hoja ${page + 1} de ${sheets}` : '';
    $<HTMLButtonElement>('[data-page="-1"]', dlg).disabled = page === 0;
    $<HTMLButtonElement>('[data-page="1"]', dlg).disabled = page >= sheets - 1;
    dlg.querySelectorAll<HTMLButtonElement>('[data-pdf], [data-svg], [data-cricut]').forEach((b) => (b.disabled = !total));
    $('[data-only]', dlg).hidden = kindOf(S.d) !== kind || !listOf().some((x) => x !== S.d);
    const missing = per && total % per ? per - (total % per) : 0;
    $('[data-fill-hint]', dlg).textContent = missing ? `Caben ${missing} más en la última hoja.` : '';
    $('[data-cricut-tally]', dlg).textContent = total
      ? `Para Cricut: ${now.images} ${now.images === 1 ? 'imagen' : 'imágenes'}${now.each ? ` de hasta ${now.each} botones` : ''}.`
      : '';
    const c = $<HTMLCanvasElement>('[data-sheet]', dlg);
    const dpr = window.devicePixelRatio || 1;
    const w = c.clientWidth || 360;
    c.width = Math.round(w * dpr);
    c.height = Math.round(((w * print.paper.height) / print.paper.width) * dpr);
    await now.draw(c.getContext('2d')!, c.width / print.paper.width);
  }, 80);
}

interface Sheets { total: number; sheets: number; images: number; /** Cuántos entran, si todos miden lo mismo. */ per?: number; each?: number; draw(ctx: CanvasRenderingContext2D, k: number): unknown }
function buttonSheets(shape: ShapeId): Sheets {
  const stamps = stampsOf(listOf()), per = perSheet(SHAPES[shape]), each = perCricut(SHAPES[shape]), sheets = sheetsOf(stamps, per);
  return {
    total: stamps.length, sheets: sheets.length, per, each, images: Math.ceil(stamps.length / each),
    draw: (ctx, k) => drawSheet(ctx, sheets[page] ?? [], k, { ...press, tone: false }),
  };
}
function stickerSheets(): Sheets {
  const list = cutouts(listOf(), sources), sheets = sheetsFor(list);
  return { total: list.length, sheets: sheets.length, images: imagesFor(list).length, draw: (ctx, k) => drawStickers(ctx, list, sheets[page] ?? [], k, press, sources) };
}

// al borrar o recuperar un botón con el diálogo abierto
// (solo si cambió qué botones hay: cambiar copias también avisa y no debe robar el foco)
const idsNow = () => buttons().map((x) => x.id).sort().join();
let idsShown = '';
on('library', () => { if (dlg.open && idsNow() !== idsShown) draw(); });

dlg.addEventListener('change', (e) => {
  const el = e.target as HTMLInputElement;
  if (el.name === 'hoja-forma') { kind = el.value as Kind; page = 0; draw(); }
});
dlg.querySelectorAll<HTMLInputElement>('[data-press]').forEach((el) => el.addEventListener('input', () => {
  const k = el.dataset.press!;
  press[k as 'cut' | 'tone' | 'fold' | 'safe'] = el.checked;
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
  const target = kindOf(S.d) === kind ? S.d : ofKind()[0];
  if (!target) return;
  if (kind === 'sticker') target.qty += roomFor(target);
  else {
    const per = perSheet(SHAPES[kind]), total = listOf().reduce((s, x) => s + x.qty, 0);
    target.qty += (per - (total % per)) % per || per;
  }
  if (target === S.d) commit();
  draw();
});

/** Deja en la hoja solo el diseño abierto; las copias de los demás vuelven con «Deshacer». */
$('[data-only]', dlg).addEventListener('click', () => {
  const others = listOf().filter((x) => x !== S.d).map((x) => ({ x, qty: x.qty }));
  const set = (x: Design, qty: number) => { x.qty = qty; tune(x, `qty:${x.id}`, { qty }); };
  others.forEach(({ x }) => set(x, 0));
  if (!S.d.qty) set(S.d, 1);
  page = 0;
  draw();
  toast(`Solo «${S.d.name}» en la hoja.`, () => { others.forEach(({ x, qty }) => set(x, qty)); draw(); });
});

/** Cuántas copias más entran sin pasar a otra hoja; si la última está llena, las de una hoja nueva. */
function roomFor(d: Design) {
  const pages = (more: number) => sheetsFor(cutouts([...listOf().filter((x) => x !== d), { ...d, qty: d.qty + more }], sources)).length;
  const now = Math.max(1, pages(0)), limit = pages(1) > now ? now + 1 : now;
  let more = 1;
  while (d.qty + more < 240 && pages(more + 1) <= limit) more++;
  return more;
}

$('[data-pdf]', dlg).addEventListener('click', (e) => busy(e.currentTarget as HTMLButtonElement, 'Armando hojas…', async () => {
  const list = listOf();
  await ready(list);
  const fix = sheetMatrix(calibration());
  downloadBlob(await (kind === 'sticker' ? stickersPdf(cutouts(list, sources, 'fine'), press, sources, fix) : sheetsPdf(stampsOf(list), press, fix)), `${fileBase()}.pdf`);
}));
$('[data-svg]', dlg).addEventListener('click', (e) => busy(e.currentTarget as HTMLButtonElement, 'Trazando…', async () => {
  const list = listOf(), fix = cutMatrix(calibration().cut);
  await ready(list);
  const { name, blob } = kind === 'sticker' ? stickersCut(cutouts(list, sources, 'fine'), fileBase(), fix) : cutDownload(stampsOf(list), fileBase(), fix);
  downloadBlob(blob, name);
}));

$('[data-cricut]', dlg).addEventListener('click', (e) => busy(e.currentTarget as HTMLButtonElement, 'Creando…', async () => {
  const list = listOf();
  await ready(list);
  const fix = cricutMatrix(calibration());
  const { name, blob } = await (kind === 'sticker' ? stickersPng(cutouts(list, sources, 'fine'), press, fileBase(), sources, fix) : cricutDownload(stampsOf(list), press, fileBase(), fix));
  downloadBlob(blob, name);
}));
