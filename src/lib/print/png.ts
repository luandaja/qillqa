// Marca la resolución en un PNG (chunk pHYs) para que los programas lo abran a su tamaño real.
import { crc32 } from './zip';

const SIGNATURE = 8;
const IHDR_END = SIGNATURE + 4 + 4 + 13 + 4;
const encoder = new TextEncoder();

const chunk = (type: string, data: Uint8Array): Uint8Array => {
  const body = new Uint8Array(4 + data.length);
  body.set(encoder.encode(type));
  body.set(data, 4);
  const out = new Uint8Array(4 + body.length + 4);
  const view = new DataView(out.buffer);
  view.setUint32(0, data.length);
  out.set(body, 4);
  view.setUint32(4 + body.length, crc32(body));
  return out;
};

/** Devuelve el PNG con su resolución en puntos por pulgada (cambia la que traiga, si trae una). */
export const pngWithDpi = (png: Uint8Array, dpi: number): Uint8Array => {
  const ppm = Math.round(dpi / 0.0254);
  const data = new Uint8Array(9);
  const view = new DataView(data.buffer);
  view.setUint32(0, ppm);
  view.setUint32(4, ppm);
  data[8] = 1; // metros
  // quita un pHYs que ya venga, para no dejar dos
  const parts: Uint8Array[] = [png.subarray(0, IHDR_END), chunk('pHYs', data)];
  const read = new DataView(png.buffer, png.byteOffset, png.byteLength);
  for (let at = IHDR_END; at < png.length;) {
    const size = 12 + read.getUint32(at);
    const type = String.fromCharCode(...png.subarray(at + 4, at + 8));
    if (type !== 'pHYs') parts.push(png.subarray(at, at + size));
    at += size;
  }
  const out = new Uint8Array(parts.reduce((s, p) => s + p.length, 0));
  parts.reduce((at, p) => (out.set(p, at), at + p.length), 0);
  return out;
};
