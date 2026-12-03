// Banco de trabajo: elegir, mover, ocultar y reescribir piezas; descargar para Cricut o para Affinity.
import { parse, type Font } from 'opentype.js';
import fontUrl from '@fontsource/jetbrains-mono/files/jetbrains-mono-latin-700-normal.woff?url';
import { textPath } from '../lib/outline';

type LayerState = { dx: number; dy: number; hidden: boolean; text?: string };
type State = { layers: Record<string, LayerState>; material?: string };

const main = document.querySelector<HTMLElement>('.banco')!;
const slug = main.dataset.design!;
const W = Number(main.dataset.w);
const H = Number(main.dataset.h);
const figure = main.querySelector<HTMLElement>('.vista')!;
const svg = figure.querySelector<SVGSVGElement>('svg')!;
const mesa = main.querySelector<HTMLElement>('.mesa')!;
const announce = document.querySelector<HTMLElement>('[data-announce]')!;
const KEY = `qillqa:${slug}`;

const groups = new Map<string, SVGGElement>();
svg.querySelectorAll<SVGGElement>(':scope > g[id]').forEach((g) => groups.set(g.id, g));
const original = new Map([...groups].map(([id, g]) => [id, g.querySelector('text')?.textContent ?? undefined]));
const items = new Map<string, HTMLElement>();
main.querySelectorAll<HTMLElement>('.capa').forEach((li) => items.set(li.dataset.layer!, li));
const label = (id: string) => items.get(id)?.querySelector('[data-select]')?.textContent ?? id;

// ---------- estado (se guarda en este navegador) ----------
const load = (): State => {
  try {
    return JSON.parse(localStorage.getItem(KEY) ?? '') as State;
  } catch {
    return { layers: {} };
  }
};
let state = load();
const layer = (id: string): LayerState => (state.layers[id] ??= { dx: 0, dy: 0, hidden: false });
const save = () => localStorage.setItem(KEY, JSON.stringify(state));

function apply(id: string) {
  const g = groups.get(id);
  if (!g) return;
  const s = layer(id);
  if (s.dx || s.dy) g.setAttribute('transform', `translate(${s.dx.toFixed(2)} ${s.dy.toFixed(2)})`);
  else g.removeAttribute('transform');
  g.classList.toggle('oculta', s.hidden);
  const li = items.get(id);
  li?.querySelector('[data-toggle]')?.setAttribute('aria-pressed', String(!s.hidden));
  li?.querySelector('[data-toggle]')?.setAttribute('aria-label', `${s.hidden ? 'Mostrar' : 'Ocultar'} ${label(id)}`);
  const text = g.querySelector('text');
  if (text && s.text !== undefined) text.textContent = s.text;
  if (text) fitText(text);
  const input = li?.querySelector<HTMLInputElement>('[data-text]');
  if (input && s.text !== undefined && input.value !== s.text) input.value = s.text;
}

// un texto que se alarga se achica hasta caber en el ancho del original (no cruza la unión del sector)
function fitText(text: SVGTextElement) {
  const fit = Number(text.dataset.fitWidth);
  if (!fit) return;
  text.dataset.baseSize ??= text.getAttribute('font-size') ?? '16';
  const base = Number(text.dataset.baseSize);
  text.setAttribute('font-size', String(base));
  const len = text.getComputedTextLength();
  if (len > fit) text.setAttribute('font-size', (base * fit / len).toFixed(2));
}

function setMaterial(id: string | undefined) {
  const radio = main.querySelector<HTMLInputElement>(`input[name="material"][value="${id}"]`)
    ?? main.querySelector<HTMLInputElement>('input[name="material"]:checked');
  if (!radio) return;
  radio.checked = true;
  figure.style.setProperty('--ground', radio.dataset.ground!);
  figure.style.setProperty('--ink-piece', radio.dataset.ink!);
}

groups.forEach((_g, id) => apply(id));
setMaterial(state.material);
document.fonts.ready.then(() => svg.querySelectorAll('text').forEach(fitText));

// ---------- escala del tapete: la cuadrícula mide 1 cm de verdad respecto al diseño ----------
const fitGrid = () => {
  const r = figure.getBoundingClientRect();
  const m = mesa.getBoundingClientRect();
  const cm = (r.width / W) * 10;
  mesa.style.setProperty('--cm', `${cm}px`);
  mesa.style.setProperty('--grid-x', `${(r.left - m.left) % cm}px`);
  mesa.style.setProperty('--grid-y', `${(r.top - m.top) % cm}px`);
};
new ResizeObserver(fitGrid).observe(figure);

// ---------- elegir ----------
let selected: string | null = null;
function select(id: string | null) {
  selected = id;
  groups.forEach((g, gid) => g.classList.toggle('elegida', gid === id));
  items.forEach((li, lid) => li.querySelector('[data-select]')?.setAttribute('aria-pressed', String(lid === id)));
}

let clearAnnounce: number | undefined;
function say(msg: string) {
  announce.textContent = msg;
  clearTimeout(clearAnnounce);
  clearAnnounce = window.setTimeout(() => (announce.textContent = ''), 1200);
}

// ---------- mover: arrastre en la vista (puntero) ----------
const toMM = (e: PointerEvent) => {
  const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(svg.getScreenCTM()!.inverse());
  return { x: p.x, y: p.y };
};
let drag: { id: string; x: number; y: number; dx: number; dy: number; moved: boolean } | null = null;

svg.addEventListener('pointerdown', (e) => {
  const g = (e.target as Element).closest<SVGGElement>('svg > g[id]');
  if (e.button !== 0 || !g) return;
  e.preventDefault(); // sin selección de texto ni arrastre nativo
  const s = layer(g.id);
  const p = toMM(e);
  drag = { id: g.id, x: p.x, y: p.y, dx: s.dx, dy: s.dy, moved: false };
  select(g.id);
  document.addEventListener('pointermove', onDrag);
  document.addEventListener('pointerup', endDrag);
  document.addEventListener('pointercancel', endDrag);
});

function onDrag(e: PointerEvent) {
  if (!drag) return;
  const p = toMM(e);
  const s = layer(drag.id);
  const nx = drag.dx + p.x - drag.x;
  const ny = drag.dy + p.y - drag.y;
  if (!drag.moved && Math.hypot(nx - drag.dx, ny - drag.dy) < 0.6) return;
  drag.moved = true;
  groups.get(drag.id)!.classList.add('arrastrando');
  s.dx = clamp(nx, -W, W);
  s.dy = clamp(ny, -H, H);
  apply(drag.id);
}

function endDrag() {
  document.removeEventListener('pointermove', onDrag);
  document.removeEventListener('pointerup', endDrag);
  document.removeEventListener('pointercancel', endDrag);
  if (!drag) return;
  groups.get(drag.id)?.classList.remove('arrastrando');
  if (drag.moved) {
    save();
    say(`${label(drag.id)} movida`);
  }
  drag = null;
}

const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));

// ---------- panel: elegir, mover con flechas, ocultar, reescribir ----------
const ARROWS: Record<string, [number, number, string]> = {
  ArrowLeft: [-1, 0, 'a la izquierda'],
  ArrowRight: [1, 0, 'a la derecha'],
  ArrowUp: [0, -1, 'arriba'],
  ArrowDown: [0, 1, 'abajo'],
};

items.forEach((li, id) => {
  li.querySelector('[data-select]')!.addEventListener('click', () => select(selected === id ? null : id));
  const move = li.querySelector<HTMLButtonElement>('[data-move]')!;
  move.addEventListener('focus', () => select(id));
  move.addEventListener('keydown', (e) => {
    const a = ARROWS[e.key];
    if (!a) return;
    e.preventDefault();
    const step = e.shiftKey ? 5 : 1;
    const s = layer(id);
    s.dx = clamp(s.dx + a[0] * step, -W, W);
    s.dy = clamp(s.dy + a[1] * step, -H, H);
    apply(id);
    save();
    say(`${label(id)} movida ${step} mm ${a[2]}`);
  });
  li.querySelector('[data-toggle]')!.addEventListener('click', () => {
    const s = layer(id);
    s.hidden = !s.hidden;
    apply(id);
    save();
    say(`${label(id)} ${s.hidden ? 'oculta: no se descarga' : 'visible'}`);
  });
  li.querySelector<HTMLInputElement>('[data-text]')?.addEventListener('input', (e) => {
    layer(id).text = (e.target as HTMLInputElement).value;
    apply(id);
    save();
  });
});

main.querySelectorAll<HTMLInputElement>('input[name="material"]').forEach((r) =>
  r.addEventListener('change', () => {
    state.material = r.value;
    setMaterial(r.value);
    save();
  }),
);

main.querySelector('[data-reset]')!.addEventListener('click', () => {
  localStorage.removeItem(KEY);
  state = { layers: {} };
  groups.forEach((g, id) => {
    const t = g.querySelector('text');
    if (t && original.get(id) !== undefined) t.textContent = original.get(id)!;
    const input = items.get(id)?.querySelector<HTMLInputElement>('[data-text]');
    if (input && original.get(id) !== undefined) input.value = original.get(id)!;
    apply(id);
  });
  setMaterial(main.querySelector<HTMLInputElement>('input[name="material"][checked]')?.value);
  select(null);
  say('Diseño como el original');
});

// ---------- descargas ----------
let font: Promise<Font> | undefined;
const getFont = () => (font ??= fetch(fontUrl).then((r) => r.arrayBuffer()).then((b) => parse(b)));

async function exportSvg(kind: 'cricut' | 'editable') {
  const NS = 'http://www.w3.org/2000/svg';
  const INK = 'http://www.inkscape.org/namespaces/inkscape';
  const out = document.createElementNS(NS, 'svg');
  out.setAttribute('xmlns', NS);
  out.setAttribute('xmlns:inkscape', INK);
  out.setAttribute('width', `${W}mm`);
  out.setAttribute('height', `${H}mm`);
  out.setAttribute('viewBox', svg.getAttribute('viewBox')!);
  const f = kind === 'cricut' ? await getFont() : undefined;

  for (const [id, g] of groups) {
    const s = layer(id);
    if (s.hidden) continue;
    const copy = g.cloneNode(true) as SVGGElement;
    copy.removeAttribute('class');
    copy.removeAttribute('data-label');
    copy.setAttribute('id', id);
    copy.setAttributeNS(INK, 'inkscape:groupmode', 'layer');
    copy.setAttributeNS(INK, 'inkscape:label', label(id));
    copy.querySelectorAll('text').forEach((n) => { n.removeAttribute('data-fit-width'); n.removeAttribute('data-base-size'); });
    copy.querySelectorAll('text').forEach((t) => {
      if (!f) return;
      const p = document.createElementNS(NS, 'path');
      p.setAttribute('fill', '#000');
      p.setAttribute(
        'd',
        textPath(f, t.textContent ?? '', Number(t.getAttribute('x')), Number(t.getAttribute('y')),
          Number(t.getAttribute('font-size')), t.getAttribute('text-anchor') ?? 'start'),
      );
      t.replaceWith(p);
    });
    out.append(copy);
  }

  const text = `<?xml version="1.0" encoding="UTF-8"?>\n${new XMLSerializer().serializeToString(out)}\n`;
  const url = URL.createObjectURL(new Blob([text], { type: 'image/svg+xml' }));
  const a = Object.assign(document.createElement('a'), { href: url, download: `${slug}-${kind}.svg` });
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  say(`Descargado ${a.download}`);
}

main.querySelectorAll<HTMLButtonElement>('[data-export]').forEach((b) =>
  b.addEventListener('click', async () => {
    b.disabled = true;
    try {
      await exportSvg(b.dataset.export as 'cricut' | 'editable');
    } finally {
      b.disabled = false;
    }
  }),
);
