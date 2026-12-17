// Selector visual de fuentes: buscador, categorías, recientes y filas escritas en cada fuente.
// Recorrer la lista previsualiza en el lienzo sin tocar el historial; Enter o clic deja un solo paso de deshacer; Esc vuelve atrás.
import type { TextLayer } from '../../lib/botones/model';
import { plain } from '../../lib/texto';
import { S, commit, emit, ensureFonts, esc } from './state';
import { closePop, openPop, popOpen, type CloseHow } from './controls';
import { CATS, CAT_OF, ORDERED, fontInfo, muestraPlumon, pushRecent, recentFonts, weightFor, type Cat } from './fonts';
import { esDePlumon } from '../../lib/plumon/texto';
import { admiteDibujo } from '../../lib/plumon/capa';

let panel: HTMLElement;
let search: HTMLInputElement;
let list: HTMLElement;
let chips: HTMLElement;

let target: TextLayer | null = null;
let orig = { font: '', weight: 400 };
let cat: Cat | 'todas' = 'todas';
let active = -1;
let previewing = '';


function ensurePanel() {
  if (panel) return;
  panel = document.createElement('div');
  panel.className = 'fuentes-pop';
  panel.hidden = true;
  panel.setAttribute('role', 'dialog');
  panel.setAttribute('aria-label', 'Elegir fuente');
  panel.innerHTML = `
    <label class="visually-hidden" for="fp-buscar">Buscar fuente</label>
    <input id="fp-buscar" class="fp-buscar" type="search" placeholder="Buscar fuente" autocomplete="off" spellcheck="false"
      role="combobox" aria-expanded="true" aria-controls="fp-lista" aria-autocomplete="list" />
    <div class="fp-chips" role="radiogroup" aria-label="Categoría">${[['todas', 'Todas'], ...Object.entries(CATS)].map(([v, t]) =>
      `<button type="button" role="radio" data-cat="${v}" aria-checked="false" tabindex="-1">${t}</button>`).join('')}</div>
    <div id="fp-lista" class="fp-lista" role="listbox" tabindex="0" aria-label="Fuentes"></div>`;
  document.body.append(panel);
  search = panel.querySelector('input')!;
  list = panel.querySelector('[role="listbox"]')!;
  chips = panel.querySelector('.fp-chips')!;

  search.addEventListener('input', () => { draw(); highlight(firstIndex(), false); });
  search.addEventListener('keydown', keys);
  list.addEventListener('keydown', (e) => {
    // escribir salta al buscador
    if (e.key.length === 1 && !e.metaKey && !e.ctrlKey && !e.altKey && e.key !== ' ') {
      e.preventDefault();
      search.value += e.key;
      search.focus();
      search.dispatchEvent(new Event('input'));
      return;
    }
    keys(e);
  });
  list.addEventListener('pointermove', (e) => {
    const opt = (e.target as HTMLElement).closest<HTMLElement>('[role="option"]');
    if (opt) preview(opt.dataset.family!);
  });
  list.addEventListener('pointerleave', () => preview(options()[active]?.dataset.family ?? orig.font));
  list.addEventListener('click', (e) => {
    const opt = (e.target as HTMLElement).closest<HTMLElement>('[role="option"]');
    if (opt) confirm(opt.dataset.family!);
  });
  chips.addEventListener('click', (e) => {
    const b = (e.target as HTMLElement).closest<HTMLButtonElement>('[data-cat]');
    if (!b) return;
    setCat(b.dataset.cat as Cat | 'todas');
    b.focus();
  });
  chips.addEventListener('keydown', (e) => {
    const all = [...chips.querySelectorAll<HTMLButtonElement>('[data-cat]')];
    const i = all.findIndex((b) => b.dataset.cat === cat);
    const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
    if (!d) return;
    e.preventDefault();
    const next = all[(i + d + all.length) % all.length];
    setCat(next.dataset.cat as Cat | 'todas');
    next.focus();
  });
}

function setCat(next: Cat | 'todas') {
  cat = next;
  draw();
  highlight(firstIndex(), false);
}

const options = () => [...list.querySelectorAll<HTMLElement>('[role="option"]')];

function sampleText() {
  const first = target?.text.split('\n')[0].trim();
  return first || 'Aa Botón';
}

function row(family: string, id: string) {
  const f = fontInfo(family);
  const w = weightFor(family, target?.weight ?? 400);
  return `<div role="option" id="${id}" class="fp-fila${family === orig.font ? ' actual' : ''}" data-family="${esc(family)}" aria-selected="false">
    ${esDePlumon(family) ? `<span class="fp-muestra">${muestraPlumon(family, sampleText())}</span>` : `<span class="fp-muestra" style="font-family:'${esc(family)}';font-weight:${w}">${esc(sampleText())}</span>`}
    <span class="fp-nombre">${esc(f.label)}</span></div>`;
}

function draw() {
  const q = plain(search.value.trim());
  chips.querySelectorAll<HTMLButtonElement>('[data-cat]').forEach((b) => {
    const on = b.dataset.cat === cat;
    b.setAttribute('aria-checked', String(on));
    b.tabIndex = on ? 0 : -1;
  });
  // en lo que dibuja el plumón (la lámina, la carta), las de un trazo van primero
  const pen = admiteDibujo(S.d), order = pen ? [...ORDERED].sort((a, b) => +esDePlumon(b.family) - +esDePlumon(a.family)) : ORDERED;
  const fonts = order.filter((f) => (cat === 'todas' || CAT_OF[f.family] === cat) && (!q || plain(f.label).includes(q) || plain(f.family).includes(q) || (esDePlumon(f.family) && 'plumon un trazo'.includes(q))));
  const recent = !q && cat === 'todas' ? recentFonts() : [];
  let n = 0;
  list.innerHTML =
    (recent.length ? `<div role="group" aria-labelledby="fp-g1"><div class="fp-titulo" id="fp-g1" role="presentation">Recientes</div>${recent.map((f) => row(f, `fp-o${n++}`)).join('')}</div>` : '') +
    (fonts.length
      ? `<div role="group" aria-labelledby="fp-g2"><div class="fp-titulo" id="fp-g2" role="presentation">${cat === 'todas' ? 'Todas' : CATS[cat]}</div>${fonts.map((f) => row(f.family, `fp-o${n++}`)).join('')}</div>`
      : `<p class="fp-nada">Ninguna fuente se llama así.</p>`);
  active = -1;
}

const firstIndex = () => {
  const all = options();
  if (search.value.trim() || cat !== 'todas') return all.length ? 0 : -1;
  // sin filtro: la fuente actual (en la lista completa, no en recientes)
  const i = all.map((o) => o.dataset.family).lastIndexOf(orig.font);
  return i;
};

function highlight(i: number, show = true) {
  const all = options();
  all.forEach((o, j) => o.setAttribute('aria-selected', String(j === i)));
  active = i;
  const o = all[i];
  if (!o) { list.removeAttribute('aria-activedescendant'); search.removeAttribute('aria-activedescendant'); return; }
  list.setAttribute('aria-activedescendant', o.id);
  search.setAttribute('aria-activedescendant', o.id);
  o.scrollIntoView({ block: 'nearest' });
  if (show) preview(o.dataset.family!);
}

function keys(e: KeyboardEvent) {
  const all = options();
  const move = e.key === 'ArrowDown' ? 1 : e.key === 'ArrowUp' ? -1 : 0;
  if (move) {
    e.preventDefault();
    if (!all.length) return;
    highlight(active < 0 ? (move > 0 ? 0 : all.length - 1) : (active + move + all.length) % all.length);
  } else if (e.key === 'Home' && e.currentTarget === list) { e.preventDefault(); highlight(0); }
  else if (e.key === 'End' && e.currentTarget === list) { e.preventDefault(); highlight(all.length - 1); }
  else if (e.key === 'Enter') {
    e.preventDefault();
    const o = all[active];
    if (o) confirm(o.dataset.family!);
  }
}

/** Cambia la fuente en el lienzo sin guardar un paso. */
function preview(family: string) {
  if (!target || previewing === family) return;
  previewing = family;
  target.font = family;
  target.weight = weightFor(family, orig.weight);
  emit('change');
  void ensureFonts([S.d]);
}

function confirm(family: string) {
  if (!target) return;
  const l = target;
  preview(family);
  pushRecent(family);
  target = null;
  previewing = '';
  closePop('done');
  commit(`font:${l.id}`);
}

function closed(how: CloseHow) {
  if (!target) return;
  // salir sin elegir: todo como estaba
  target.font = orig.font;
  target.weight = orig.weight;
  target = null;
  previewing = '';
  emit('change');
  void how;
}

export function openFontPicker(trigger: HTMLElement, l: TextLayer) {
  ensurePanel();
  if (popOpen(panel)) { closePop('esc'); return; }
  target = l;
  orig = { font: l.font, weight: l.weight };
  previewing = l.font;
  search.value = '';
  cat = 'todas';
  draw();
  openPop({ trigger, panel, width: 292, onClose: closed });
  highlight(firstIndex(), false);
  list.focus();
  // las filas piden sus fuentes al pintarse; el lienzo, al previsualizar
}
