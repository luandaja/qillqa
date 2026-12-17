// Lo común de toda descarga del editor: esperar fotos y fuentes, nombre de archivo, botón ocupado y PNG a 300 dpi.
import { print, shapePath } from '../../lib/botones/config';
import { paint, type Design } from '../../lib/botones/model';
import { isSticker, stickerCanvas } from '../../lib/botones/pieza';
import { flat } from '../../lib/mockups/producto';
import { pngWithDpi } from '../../lib/print/png';
import { slug } from '../../lib/texto';
import { extent, isButton, shapeOf } from '../../lib/productos/superficies';
import { S, downloadBlob, ensureFonts, ensurePhotos, paperSources as sources, toBlob } from './state';

export const ready = async (list: Design[]) => { await ensurePhotos(list); await ensureFonts(list); await document.fonts.ready; };

export const fileName = (name: string, fallback = 'diseno') => slug(name) || fallback;

/** Deja el botón en espera mientras corre `job`. */
export async function busy(btn: HTMLButtonElement, label: string, job: () => Promise<void>) {
  const before = btn.textContent;
  btn.disabled = true;
  btn.textContent = label;
  try { await job(); } catch (err) { console.error(err); alert('El navegador no pudo crear el archivo. Prueba desde la computadora.'); }
  btn.textContent = before;
  btn.disabled = false;
}

/** PNG a 300 dpi del diseño abierto: el botón con su corte; el sticker, con su borde; el producto, solo el diseño y sin fondo. */
export async function downloadPng() {
  await ready([S.d]);
  const scale = print.dpi / print.inch;
  const c = isSticker(S.d.shape) ? stickerCanvas(S.d, scale, sources, 'fine') : isButton(S.d.shape) ? buttonPng(S.d, scale) : flat(S.d, Math.round(Math.max(...extent(shapeOf(S.d.shape))) * scale), sources);
  const png = pngWithDpi(new Uint8Array(await (await toBlob(c, 'image/png')).arrayBuffer()), print.dpi);
  downloadBlob(new Blob([png as BlobPart], { type: 'image/png' }), `${fileName(S.d.name, 'boton')}.png`);
}
function buttonPng(d: Design, scale: number) {
  const sh = shapeOf(d.shape), { side } = sh;
  const c = Object.assign(document.createElement('canvas'), { width: Math.round(side * scale), height: Math.round(side * scale) });
  const ctx = c.getContext('2d')!;
  ctx.beginPath(); shapePath(ctx, sh, side, c.width / 2, c.width / 2, scale); ctx.clip();
  paint(ctx, d, scale, sources);
  return c;
}
