// Quitar fondo: varita (por parecido de color), borrador y pincel para recuperar.
import type { Spot } from '../../lib/botones/config';
import type { ImageLayer } from '../../lib/botones/model';
import { isCutPhoto, swapCut, trimCut } from '../../lib/botones/recorte';
import { keepRoom, roomFor } from './ops';
import { S, bitmaps, commit, ensurePhoto, layer, saveCut, savePhoto, say, toast, type Picture } from './state';

const $ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => r.querySelector<T>(s)!;
const $$ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => [...r.querySelectorAll<T>(s)];

const dlg = $<HTMLDialogElement>('[data-cutout-dialog]');
const work = $<HTMLCanvasElement>('[data-cut-canvas]');
const wctx = work.getContext('2d', { willReadFrequently: true })!;
let original: Picture | undefined;
let cutHistory: ImageData[] = [];
let editing: ImageLayer | undefined;
const tool = () => $<HTMLInputElement>('input[name="herr"]:checked').value;
const cutVal = (k: string) => $<HTMLInputElement>(`[data-cut="${k}"]`);

document.addEventListener('qillqa:cutout', async () => {
  const l = layer();
  if (l?.type !== 'image') return;
  if (!l.photo) return say('Primero pon una foto en el hueco.');
  await ensurePhoto(l.photo);
  original = bitmaps.get(l.photo);
  if (!original) return;
  editing = l;
  work.width = original.width;
  work.height = original.height;
  wctx.clearRect(0, 0, work.width, work.height);
  wctx.drawImage(original, 0, 0);
  cutHistory = [];
  dlg.showModal();
});

const toolsShown = () => $$('[data-tool]', dlg).forEach((el) => (el.hidden = !el.dataset.tool!.split(' ').includes(tool())));
dlg.addEventListener('change', (e) => { if ((e.target as HTMLInputElement).name === 'herr') toolsShown(); });
dlg.addEventListener('input', () => { $('[data-cut-out="tol"]').textContent = cutVal('tol').value; });
$('[data-cut-out="tol"]').textContent = cutVal('tol').value;

const snapshot = () => {
  cutHistory.push(wctx.getImageData(0, 0, work.width, work.height));
  if (cutHistory.length > 20) cutHistory.shift();
};
$('[data-cut-undo]').addEventListener('click', () => { const prev = cutHistory.pop(); if (prev) wctx.putImageData(prev, 0, 0); });
$('[data-cut-cancel]').addEventListener('click', () => dlg.close());
dlg.addEventListener('close', () => { cutHistory = []; editing = undefined; });

$('[data-cut-done]').addEventListener('click', async () => {
  const l = editing;
  if (!l) return dlg.close();
  if (cutHistory.length) {
    if (isCutPhoto(S.d, l)) {
      const cut = await saveCut(work), room = roomFor(l);
      if (cut === 'empty') return toast('Se borró todo. Usa «Deshacer» o «Recuperar».');
      // recién puesta, vuelve a llenar su lugar; si ya se acomodó a mano, lo que se ve no se mueve
      if (room) { swapCut(l, cut.photo, cut.aspect, room); keepRoom(l, room); } else trimCut(l, cut.photo, work.width / work.height, cut.box);
    } else l.photo = await savePhoto(work, true);
    commit();
    say('Fondo quitado.');
  }
  dlg.close();
});

const imagePoint = (e: PointerEvent): Spot => {
  const r = work.getBoundingClientRect();
  return [((e.clientX - r.left) / r.width) * work.width, ((e.clientY - r.top) / r.height) * work.height];
};

function wand([x, y]: Spot, tol: number, contiguous: boolean) {
  const W = work.width, H = work.height;
  const sx = Math.floor(x), sy = Math.floor(y);
  if (sx < 0 || sy < 0 || sx >= W || sy >= H) return;
  const img = wctx.getImageData(0, 0, W, H);
  const p = img.data;
  const s = (sy * W + sx) * 4;
  if (p[s + 3] === 0) return;
  const [r0, g0, b0] = [p[s], p[s + 1], p[s + 2]];
  const limit = tol * tol * 3;
  const near = (i: number) => {
    const dr = p[i] - r0, dg = p[i + 1] - g0, db = p[i + 2] - b0;
    return p[i + 3] > 0 && dr * dr + dg * dg + db * db <= limit;
  };
  snapshot();
  if (!contiguous) {
    for (let i = 0; i < p.length; i += 4) if (near(i)) p[i + 3] = 0;
  } else {
    const seen = new Uint8Array(W * H);
    const stack = new Int32Array(W * H);
    let top = 0;
    stack[top++] = sy * W + sx;
    seen[sy * W + sx] = 1;
    while (top) {
      const q = stack[--top];
      const i = q * 4;
      if (!near(i)) continue;
      p[i + 3] = 0;
      const qx = q % W;
      const push = (n: number) => { if (!seen[n]) { seen[n] = 1; stack[top++] = n; } };
      if (qx > 0) push(q - 1);
      if (qx < W - 1) push(q + 1);
      if (q >= W) push(q - W);
      if (q < W * (H - 1)) push(q + W);
    }
  }
  wctx.putImageData(img, 0, 0);
}

function brush(from: Spot, to: Spot, restore: boolean) {
  const r = (Number(cutVal('brush').value) / 2) * (work.width / work.getBoundingClientRect().width);
  const dist = Math.hypot(to[0] - from[0], to[1] - from[1]);
  const steps = Math.max(1, Math.ceil(dist / (r / 3)));
  wctx.save();
  wctx.beginPath();
  for (let k = 0; k <= steps; k++) {
    const x = from[0] + ((to[0] - from[0]) * k) / steps;
    const y = from[1] + ((to[1] - from[1]) * k) / steps;
    wctx.moveTo(x + r, y);
    wctx.arc(x, y, r, 0, Math.PI * 2);
  }
  if (restore && original) {
    wctx.clip();
    wctx.clearRect(0, 0, work.width, work.height);
    wctx.drawImage(original, 0, 0);
  } else {
    wctx.globalCompositeOperation = 'destination-out';
    wctx.fill();
  }
  wctx.restore();
}

let stroke: Spot | null = null;
work.addEventListener('pointerdown', (e) => {
  e.preventDefault();
  const p = imagePoint(e);
  if (tool() === 'wand') return wand(p, Number(cutVal('tol').value), cutVal('contig').checked);
  snapshot();
  work.setPointerCapture(e.pointerId);
  stroke = p;
  brush(p, p, tool() === 'restore');
});
work.addEventListener('pointermove', (e) => {
  if (!stroke) return;
  const p = imagePoint(e);
  brush(stroke, p, tool() === 'restore');
  stroke = p;
});
work.addEventListener('pointerup', () => (stroke = null));
work.addEventListener('pointercancel', () => (stroke = null));

