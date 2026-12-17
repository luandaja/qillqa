// Los píxeles de un diseño, para comparar si dos se ven igual.
import type { Design, Sources } from '../src/lib/botones/model';
import { stickerCanvas } from '../src/lib/botones/pieza';

export const inkCanvas = (d: Design, src: Sources) => { const c = stickerCanvas(d, 2, src); return [...c.getContext('2d')!.getImageData(0, 0, c.width, c.height).data]; };
