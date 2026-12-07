// Hoja A4: cuántas piezas caben de cada forma y que el corte del corazón quede dentro de la hoja sin pisarse.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { SHAPES } from '../src/lib/botones/config';
import { cutSvg, perSheet } from '../src/lib/botones/sheet';

test('piezas por hoja', () => {
  assert.deepEqual(
    Object.fromEntries(Object.entries(SHAPES).map(([id, s]) => [id, perSheet(s)])),
    { square: 12, round: 8, round37: 15, round25: 35, heart: 8 },
  );
});

test('el corte del corazón: un trazado por pieza, dentro de la hoja y sin cruzarse', () => {
  const s = SHAPES.heart;
  const svg = cutSvg(Array.from({ length: perSheet(s) }, () => ({ shape: s, paint: () => {} })), [0, 0]);
  const paths = [...svg.matchAll(/<path d="([^"]+)"/g)].map((m) => m[1].match(/-?\d+(\.\d+)?/g)!.map(Number));
  assert.equal(paths.length, 8);
  const boxes = paths.map((v) => {
    const xs = v.filter((_, i) => i % 2 === 0), ys = v.filter((_, i) => i % 2 === 1);
    return { x0: Math.min(...xs), x1: Math.max(...xs), y0: Math.min(...ys), y1: Math.max(...ys) };
  });
  for (const b of boxes) {
    assert.ok(b.x0 >= 0 && b.y0 >= 0 && b.x1 <= 210 && b.y1 <= 297, JSON.stringify(b));
    assert.ok(Math.abs(b.x1 - b.x0 - 70) < 0.3 && Math.abs(b.y1 - b.y0 - 65.3) < 0.3, 'tamaño del corte');
  }
  for (const [i, a] of boxes.entries()) for (const b of boxes.slice(i + 1)) {
    assert.ok(a.x1 <= b.x0 || b.x1 <= a.x0 || a.y1 <= b.y0 || b.y1 <= a.y0, 'se pisan');
  }
});

test('el corte del corazón deja el mismo papel en todo el borde (también en la muesca)', async () => {
  const { heartAround, heartPoints } = await import('../src/lib/botones/config');
  const face = heartPoints(57, 64);
  const seg = (x: number, y: number, [ax, ay]: number[], [bx, by]: number[]) => {
    const dx = bx - ax, dy = by - ay, t = Math.max(0, Math.min(1, ((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy || 1)));
    return Math.hypot(x - ax - t * dx, y - ay - t * dy);
  };
  const dist = ([x, y]: [number, number]) => Math.min(...face.map((p, i) => seg(x, y, p, face[(i + 1) % face.length])));
  for (const p of heartAround(57, 6.5)) assert.ok(Math.abs(dist(p) - 6.5) < 0.15, `a ${dist(p).toFixed(2)} mm en ${p}`);
});

test('PNG para Cricut: cuántos botones por imagen y que quepa en «Imprimir y cortar»', async () => {
  const { perCricut, cricutSize } = await import('../src/lib/botones/sheet');
  const { print } = await import('../src/lib/botones/config');
  assert.deepEqual(
    Object.fromEntries(Object.entries(SHAPES).map(([id, s]) => [id, perCricut(s)])),
    { square: 6, round: 6, round37: 12, round25: 24, heart: 6 },
  );
  for (const s of Object.values(SHAPES)) {
    const [w, h] = cricutSize(s, perCricut(s));
    assert.ok(w <= print.cricut.width && h <= print.cricut.height, `${s.label} ${w} × ${h}`);
  }
  assert.deepEqual(cricutSize(SHAPES.round, 1), [69, 69]);
  assert.deepEqual(cricutSize(SHAPES.round, 3), [141, 141]);
});

test('el PNG lleva 300 dpi (pHYs) y un solo pHYs', async () => {
  const { pngWithDpi } = await import('../src/lib/print/png');
  const { crc32 } = await import('../src/lib/print/zip');
  // PNG mínimo de 1 × 1: firma, IHDR, IDAT, IEND
  const b64 = 'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==';
  const png = Uint8Array.from(Buffer.from(b64, 'base64'));
  const once = pngWithDpi(png, 300);
  const twice = pngWithDpi(once, 300);
  assert.equal(twice.length, once.length);
  const chunks = (b: Uint8Array) => {
    const v = new DataView(b.buffer, b.byteOffset, b.byteLength);
    const out: { type: string; data: Uint8Array; crc: number; body: Uint8Array }[] = [];
    for (let at = 8; at < b.length;) {
      const n = v.getUint32(at);
      out.push({ type: String.fromCharCode(...b.subarray(at + 4, at + 8)), data: b.subarray(at + 8, at + 8 + n), body: b.subarray(at + 4, at + 8 + n), crc: v.getUint32(at + 8 + n) });
      at += 12 + n;
    }
    return out;
  };
  const list = chunks(twice);
  assert.deepEqual(list.map((c) => c.type), ['IHDR', 'pHYs', 'IDAT', 'IEND']);
  for (const c of list) assert.equal(c.crc, crc32(c.body), c.type);
  const p = new DataView(list[1].data.buffer, list[1].data.byteOffset, 9);
  assert.equal(p.getUint32(0), 11811);
  assert.equal(p.getUint8(8), 1);
});
