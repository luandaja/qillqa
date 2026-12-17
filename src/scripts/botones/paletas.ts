// Panel «Paletas»: recolorear el diseño entero, y el taller para crear la propia desde un color o desde códigos hex.
import { OWN_RULES, SCHEMES, TAKES, build, dull, faults, fromColor, inTune, readHex, type Built, type SchemeId } from '../../lib/botones/armonia';
import { contrast, isHex, luminance, norm } from '../../lib/botones/color';
import { PALETTES, PALETTE_GROUPS, type Palette } from '../../lib/botones/palettes';
import { VARIANTS, recolor } from '../../lib/botones/recolor';
import { keepReadable } from '../../lib/botones/reshape';
import { areaOf, surfaceClass } from '../../lib/productos/superficies';
import type { Design } from '../../lib/botones/model';
import { ALL, card, chipRow } from './cards';
import { OWN, dropPalette, namedPalette, ownPalettes, palette, savePalette } from './paleta';
import { S, commit, on, say, toast, undo } from './state';
import { thumb } from './thumbs';

const panel = document.querySelector<HTMLElement>('[data-panel="paletas"]')!;
const $ = <T extends Element = HTMLElement>(s: string) => panel.querySelector<T>(s)!;

const strip = (cs: string[]) => {
  const s = Object.assign(document.createElement('span'), { className: 'paleta-mini' });
  s.innerHTML = cs.map((c) => `<i style="background:${c}"></i>`).join('');
  return s;
};

/* ---------- ponerle una paleta al diseño ---------- */

// Cada toque recolorea desde el diseño de antes de empezar a probar paletas (no encadena recoloreos):
// así tocar la misma otra vez da otra combinación y cambiar de paleta no va «gastando» los colores.
let group = ALL;
let trial: { id: string; base: Design; after: string; palette: string; variant: number } | null = null;
const trialBase = () => (trial && trial.id === S.d.id && trial.after === JSON.stringify(S.d) ? trial.base : S.d);

function painted(base: Design, colors: string[], variant = 0) {
  const d = recolor(structuredClone(base), colors, variant);
  d.palette = colors.map(norm);
  // en un sticker el texto suele ir directo sobre el borde, que también cambió
  if (areaOf(d.shape)?.product.contour) keepReadable(d);
  return d;
}

let applying = false;
function applyPalette(p: Palette) {
  const base = trialBase() === S.d ? structuredClone(S.d) : trial!.base;
  const variant = trial && trial.base === base && trial.palette === p.id ? (trial.variant + 1) % VARIANTS : 0;
  const { bg, layers, frame, palette: colors, base: edge } = painted(base, p.colors, variant);
  Object.assign(S.d, { bg, layers, palette: colors }, frame && { frame }, edge && { base: edge });
  // `commit` avisa del cambio y el panel se redibujaría antes de saber que esto es una prueba (y con el diseño
  // ya recoloreado como base): rearmaba todas las miniaturas dos veces por toque
  applying = true;
  try { commit(); } finally { applying = false; }
  trial = { id: S.d.id, base, after: JSON.stringify(S.d), palette: p.id, variant };
  toast(`Paleta «${p.name}»${variant ? ` · combinación ${variant + 1} de ${VARIANTS}` : ''}.`, undo);
  drawPalettes();
  panel.querySelector<HTMLElement>(`[data-pal="${p.id}"]`)?.focus();
}

/* ---------- lista ---------- */

const ICON = {
  edit: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="m3 13 .6-2.8 7-7 2.2 2.2-7 7Z"/></svg>',
  x: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="m4 4 8 8M12 4l-8 8"/></svg>',
};
const tool = (cls: string, icon: string, label: string, act: () => void) => {
  const b = Object.assign(document.createElement('button'), { type: 'button', className: `tarjeta-quitar ${cls}`, innerHTML: icon, title: label });
  b.setAttribute('aria-label', label);
  b.addEventListener('click', act);
  return b;
};

function paletteCard(p: Palette, base: Design, known?: string) {
  const li = card({ shape: base.shape, make: () => painted(base, p.colors) }, p.name, () => applyPalette(p));
  const b = li.querySelector('button')!;
  b.dataset.pal = p.id;
  b.setAttribute('aria-label', `Paleta ${p.name}`);
  b.setAttribute('aria-pressed', String(known === p.id));
  b.querySelector('span')!.before(strip(p.colors));
  if (p.group === OWN) li.append(
    tool('editar', ICON.edit, `Editar ${p.name}`, () => openMaker({ id: p.id, name: p.name, colors: p.colors })),
    tool('', ICON.x, `Borrar ${p.name}`, () => {
      const back = dropPalette(p.id);
      drawPalettes();
      toast(`Paleta «${p.name}» borrada.`, () => { back(); drawPalettes(); });
    }),
  );
  return li;
}

let drawn = '';
export function drawPalettes() {
  if (applying) return;
  if (making) return drawMaker();
  const base = trialBase(), own = ownPalettes();
  const now = palette(), known = namedPalette(now);
  // las miniaturas son caras: solo se rehacen si cambió el diseño del que salen (`base`, que no cambia mientras se
  // prueban paletas) o la lista; tocar una paleta solo mueve la marca y la tira de arriba
  const key = JSON.stringify([group, own, base]);
  if (key === drawn && $('[data-palettes]').childElementCount) {
    if (JSON.stringify([now, known?.id]) !== drawnNow) drawNow(now, known);
    panel.querySelectorAll<HTMLElement>('[data-pal]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.pal === known?.id)));
    return;
  }
  drawn = key;
  drawNow(now, known);
  if (group === OWN && !own.length) group = ALL;
  const groups = [...(own.length ? [OWN] : []), ...PALETTE_GROUPS];
  $('[data-palette-groups]').replaceChildren(chipRow({ label: 'Estilo', values: groups, current: group, scope: 'paletas', pick: (v) => { group = v; drawPalettes(); } }));
  $('[data-palettes]').replaceChildren(...[...own, ...PALETTES].filter((p) => group === ALL || p.group === group).map((p) => paletteCard(p, base, known?.id)));
}
let drawnNow = '';
/** «Colores de este diseño»: la tira de arriba, con su nombre si es una paleta conocida. */
function drawNow(now: string[], known: Palette | undefined) {
  drawnNow = JSON.stringify([now, known?.id]);
  $('[data-palette-now]').replaceChildren(strip(now), Object.assign(document.createElement('span'), { textContent: known?.name ?? 'Colores de este diseño' }));
  if (!known) {
    const b = Object.assign(document.createElement('button'), { type: 'button', className: 'enlace', textContent: 'Guardar' });
    b.addEventListener('click', () => openMaker({ name: S.d.name, colors: now }));
    $('[data-palette-now]').append(b);
  }
}
/** «Cambiar», con el panel ya abierto: lleva a la paleta puesta (o a la primera) para que el toque haga algo. */
export function focusPalette() {
  if (making) return;
  const b = panel.querySelector<HTMLElement>('[data-pal][aria-pressed="true"]') ?? panel.querySelector<HTMLElement>('[data-pal]');
  b?.focus({ preventScroll: true });
  b?.scrollIntoView({ block: 'center' });
}

/* ---------- taller ---------- */

type Way = 'color' | 'hex';
interface Making {
  id?: string; way: Way; color: string; scheme: SchemeId; take: number; text: string; exact: boolean;
  colors: string[];
  /** Lo que hizo el motor con los códigos pegados. */
  built?: Built;
  read: number;
  /** Se cambió un color a mano: deja de seguir al color de partida o a los códigos. */
  touched: boolean;
}
let making: Making | null = null;
const form = $<HTMLFormElement>('[data-maker]');
const nameBox = $<HTMLInputElement>('[data-maker-name]'), colorBox = $<HTMLInputElement>('[data-maker-color]'), codeBox = $<HTMLInputElement>('[data-maker-code]'), textBox = $<HTMLTextAreaElement>('[data-maker-text]');

$('[data-maker-schemes]').innerHTML = Object.entries(SCHEMES).map(([id, [label]]) => `<label><input type="radio" name="esquema" value="${id}" /><span class="eti">${label}</span></label>`).join('');

function openMaker(from: { id?: string; name?: string; colors?: string[] } = {}) {
  const p = from.colors ?? palette();
  // se parte del color más vivo de lo que ya hay
  const color = [...p.slice(1, 4)].sort((a, b) => spread(b) - spread(a))[0];
  making = { id: from.id, way: from.colors ? 'hex' : 'color', color, scheme: 'analoga', take: 0, text: from.colors ? from.colors.join(' ') : '', exact: Boolean(from.colors), colors: p, read: 0, touched: false };
  nameBox.value = from.name ?? '';
  textBox.value = making.text;
  $('[data-maker-title]').textContent = from.id ? 'Editar paleta' : 'Nueva paleta';
  compute();
  showMaker(true);
  (making.way === 'hex' ? textBox : codeBox).focus();
}
const spread = (c: string) => { const v = [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16)); return Math.max(...v) - Math.min(...v); };
function closeMaker() {
  making = null;
  showMaker(false);
  drawn = '';
  drawPalettes();
  $<HTMLElement>('[data-palette-new]').focus();
}
function showMaker(is: boolean) {
  form.hidden = !is;
  $('[data-palette-list]').hidden = is;
  panel.closest('[data-flyout]')?.scrollTo({ top: 0 });
}

/** Rehace los cinco colores según de dónde salen. */
function compute() {
  const m = making!;
  m.touched = false;
  if (m.way === 'color') {
    m.built = undefined;
    m.colors = fromColor(m.color, m.scheme, m.take).colors;
  } else {
    const codes = readHex(m.text);
    m.read = codes.length;
    if (codes.length) { m.built = build(codes, m.exact); m.colors = m.built.colors; } else m.built = undefined;
  }
  drawMaker();
}

const bit = (c: string) => `<span class="codigo"><i style="background:${c}"></i>${c}</span>`;
const count = (n: number) => (n === 1 ? '1 color' : `${n} colores`);
/** Qué hizo el motor y qué falta, en una o dos frases, con el botón que lo resuelve. */
function verdict(m: Making): { html: string; act?: 'tune' | 'exact'; label?: string } {
  if (m.way === 'hex' && !m.read && !m.touched) return { html: m.text.trim() ? 'No encuentro códigos ahí. Se escriben así: #E9C46A o 264653.' : 'Pega uno o varios códigos: completo los que falten hasta cinco.' };
  const problems = [...faults(m.colors, OWN_RULES), ...(inTune(m.colors) ? [] : ['los tonos chocan entre sí'])];
  const says: string[] = [];
  if (m.way === 'hex' && m.built && !m.touched) {
    const { changed, added, dropped } = m.built;
    if (changed.length) says.push(`Ajusté ${changed.map((c) => `${bit(c.from)} a ${bit(c.to)}`).join(', ')} para que se lean y combinen.`);
    const left = m.read - dropped.length;
    if (dropped.length) says.push(`Leí ${count(m.read)}: ${left === 1 ? 'quedó 1' : `quedaron los ${left} que más se distinguen`}${added.length ? `, más ${added.length} para que el texto se lea` : ''}.`);
    else if (added.length) says.push(`Leí ${count(m.read)} y agregué ${added.length} que ${added.length === 1 ? 'combina' : 'combinan'}.`);
  }
  const faded = m.colors.filter(dull);
  if (faded.length) says.push(`${faded.map(bit).join(' ')} ${faded.length === 1 ? 'saldrá' : 'saldrán'} más apagado${faded.length === 1 ? '' : 's'} al imprimir.`);
  if (problems.length) return { html: `Ojo: ${problems[0]}. ${says.join(' ')}`, act: 'tune', label: 'Armonizar' };
  if (m.built?.changed.length && !m.touched) return { html: says.join(' '), act: 'exact', label: 'Usar mis códigos exactos' };
  return { html: ['Combinan y se leen bien.', ...says].join(' ') };
}

function drawMaker() {
  const m = making;
  if (!m) return;
  form.querySelectorAll<HTMLInputElement>('[name="taller-desde"]').forEach((r) => (r.checked = r.value === m.way));
  form.querySelectorAll<HTMLElement>('[data-way]').forEach((el) => (el.hidden = el.dataset.way !== m.way));
  form.querySelectorAll<HTMLInputElement>('[name="esquema"]').forEach((r) => (r.checked = r.value === m.scheme));
  colorBox.value = m.color;
  if (document.activeElement !== codeBox) codeBox.value = m.color.toUpperCase();
  const row = $('[data-maker-colors]');
  if (!row.childElementCount) {
    row.innerHTML = m.colors.map((_, i) => `<label><input type="color" data-i="${i}" aria-label="Color ${i + 1}" /><span class="mono"></span></label>`).join('');
  }
  row.querySelectorAll('label').forEach((l, i) => {
    l.style.setProperty('--c', m.colors[i]);
    l.style.setProperty('--t', contrast(m.colors[i], '#161616') > contrast(m.colors[i], '#ffffff') ? '#161616' : '#ffffff');
    l.querySelector('input')!.value = m.colors[i];
    l.querySelector('span')!.textContent = m.colors[i].slice(1).toUpperCase();
  });
  const v = verdict(m), act = $<HTMLButtonElement>('[data-maker-act]');
  $('[data-maker-says]').innerHTML = v.html;
  act.hidden = !v.act;
  act.textContent = v.label ?? '';
  act.dataset.do = v.act ?? '';
  const pic = thumb(painted(trialBase(), m.colors), 120);
  pic.className = surfaceClass(S.d.shape);
  $('[data-maker-view]').replaceChildren(pic);
}

$('[data-palette-new]').addEventListener('click', () => openMaker());
$('[data-maker-cancel]').addEventListener('click', closeMaker);
form.addEventListener('input', (e) => {
  const el = e.target as HTMLInputElement, m = making;
  if (!m || el === nameBox) return;
  if (el.name === 'taller-desde') { m.way = el.value as Way; return compute(); }
  if (el.name === 'esquema') { m.scheme = el.value as SchemeId; m.take = 0; return compute(); }
  if (el === colorBox) { m.color = el.value; m.take = 0; return compute(); }
  if (el === codeBox) {
    const [c] = readHex(/^\s*#/.test(el.value) ? el.value : `#${el.value.trim()}`);
    if (c && isHex(c)) { m.color = c; m.take = 0; compute(); }
    return;
  }
  if (el.matches('textarea')) { m.text = el.value; m.exact = false; return compute(); }
  if (el.dataset.i) { m.colors = m.colors.map((c, i) => (i === Number(el.dataset.i) ? el.value : c)); m.touched = true; drawMaker(); }
});
// al salir de la casilla, el código queda escrito como se entendió
codeBox.addEventListener('change', () => { if (making) codeBox.value = making.color.toUpperCase(); });
$('[data-maker-again]').addEventListener('click', () => { if (!making) return; making.take = (making.take + 1) % TAKES; compute(); say('Otra versión.'); });
$('[data-maker-act]').addEventListener('click', (e) => {
  const m = making;
  if (!m) return;
  if ((e.currentTarget as HTMLElement).dataset.do === 'exact') { m.exact = true; return compute(); }
  m.exact = false;
  m.colors = build(m.colors).colors;
  m.touched = true;
  drawMaker();
});
form.addEventListener('submit', (e) => {
  e.preventDefault();
  if (!making) return;
  const { id, colors } = making;
  const { p, ok } = savePalette(nameBox.value || `Mi paleta ${ownPalettes().length + 1}`, [...colors].sort((a, b) => luminance(a) - luminance(b)), id);
  making = null;
  showMaker(false);
  group = OWN;
  drawn = '';
  trial = null;
  applyPalette(p);
  if (!ok) toast('Este navegador no deja guardar la paleta: quedó puesta solo en este diseño.', undo);
});
on('open', () => { if (making) closeMaker(); });
