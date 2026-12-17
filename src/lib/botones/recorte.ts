// Una foto sin fondo en un sticker: el borde sigue su silueta, así que al cambiarla entra sin máscara y en el mismo lugar.
import { isAssetRef } from './assets';
import type { Design, ImageLayer, Layer } from './model';
import { isSticker } from './pieza';

type CutLayer = ImageLayer & { mask: { shape: 'none' } };
export interface Room { readonly w: number; readonly h: number }

/** ¿Es una foto (o su hueco) que da la silueta del sticker? Un elemento, una foto con forma o un sticker redondo o cuadrado, no. */
export const isCutPhoto = (d: Pick<Design, 'shape' | 'cut'>, l?: Layer): l is CutLayer =>
  isSticker(d.shape) && !d.cut && l?.type === 'image' && l.mask.shape === 'none' && !l.part && !isAssetRef(l.photo);

/** Pone otra foto con el mismo centro y sin pasarse de `room`, entera y sin deformarla. */
export function swapCut(l: ImageLayer, photo: string, aspect: number, room: Room) {
  l.photo = photo;
  l.w = Math.round(Math.min(room.w, room.h * aspect) * 100) / 100;
  delete l.tint;
}

/** La misma foto sin el aire de alrededor: lo que se ve no se mueve. `aspect` = el de la foto entera; `box` = lo que quedó, en partes de la foto entera (0–1). */
export function trimCut(l: ImageLayer, photo: string, aspect: number, box: readonly [x: number, y: number, w: number, h: number]) {
  const dx = (box[0] + box[2] / 2 - 0.5) * l.w * (l.flip ? -1 : 1), dy = (box[1] + box[3] / 2 - 0.5) * (l.w / aspect), r = (l.rot * Math.PI) / 180;
  l.x += dx * Math.cos(r) - dy * Math.sin(r);
  l.y += dx * Math.sin(r) + dy * Math.cos(r);
  l.w *= box[2];
  l.photo = photo;
}
