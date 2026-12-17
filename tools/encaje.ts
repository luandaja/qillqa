// ¿Encajan los imanes de una ciudad? Lo usan la prueba (`serie.test`) y el revisor de una ciudad (`lugar.ts`).
import { createCanvas } from '@napi-rs/canvas';
import { paintPiece } from '../src/lib/botones/pieza';
import type { Design, Layer } from '../src/lib/botones/model';
import { hasName, isRotulo, putName } from '../src/lib/proyectos/rotulo';
import { loadPictures, sourcesFrom } from './engine-node';

// 20 px por mm, pieza de 56 con el corte a 3 mm del borde
const k = 20;
const paint = async (d: Design) => { const c = createCanvas(56 * k, 56 * k), ctx = c.getContext('2d'); paintPiece(ctx as never, d, k, sourcesFrom(await loadPictures([d])) as never); return (x: number, y: number, w: number, h: number) => ctx.getImageData(x * k, y * k, w * k || 1, h * k || 1).data; };
const off = (a: Uint8ClampedArray, b: Uint8ClampedArray) => { let n = 0; for (let i = 0; i < a.length; i += 4) if (Math.abs(a[i] - b[i]) + Math.abs(a[i + 1] - b[i + 1]) + Math.abs(a[i + 2] - b[i + 2]) > 150) n++; return n; };
const bare = (l: Layer) => JSON.stringify({ ...l, id: '', group: undefined, link: '', hidden: isRotulo(l) ? false : l.hidden });

/** Lo que falla en las piezas de una ciudad; `foto` es la de la foto cuadrada, que solo lleva el marco y la unión. Si la unión sigue en sí
 *  misma y es igual en todas, dos piezas cualquiera calzan: el fondo de cada dibujo es suyo. */
export async function encaje(list: Design[], foto: Design): Promise<string[]> {
  const bad: string[] = [], union = () => foto.layers.filter((l) => l.type === 'shape' && !l.name.startsWith('Marco'));
  if (union().length < 6) bad.push(`la unión tiene solo ${union().length} capas`);
  for (const d of list) { const has = new Set(d.layers.map(bare)); for (const l of union()) if (!has.has(bare(l))) bad.push(`${d.name}: le falta «${l.name}», o es distinta`); }
  const wrap = async (layers: Layer[], down: boolean) => { const at = await paint({ ...foto, layers }); return down ? off(at(3, 53, 50, 0), at(3, 3, 50, 0)) : off(at(53, 3, 0, 50), at(3, 3, 0, 50)); };
  for (const only of [undefined, list.find((d) => d !== foto)]) {
    putName(list, only);
    const shapes = union(), motifs = shapes.filter((l) => /de unión/.test(l.name)), sides = await wrap(shapes, false), ends = await wrap(motifs, true), como = only ? 'con la franja' : 'con el nombre';
    if (!motifs.length) bad.push('ninguna capa se llama «… de unión»');
    if (sides >= 8) bad.push(`los costados no calzan ${como}: ${sides} px`);
    if (ends >= 8) bad.push(`arriba y abajo no calzan ${como}: ${ends} px`);
    if (only && !hasName(only)) bad.push(`${only.name}: no muestra el nombre`);
  }
  putName(list);
  return bad;
}
