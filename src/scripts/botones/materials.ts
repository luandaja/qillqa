// «Lo que necesitas»: la lista de materiales del proyecto abierto, con lo que ya se tiene marcado y lista para enviar.
import { extent, isButton, shapeOf, areaOf, surfaceClass } from '../../lib/productos/superficies';
import { techOf, type Design } from '../../lib/botones/model';
import { flat } from '../../lib/mockups/producto';
import { cutSize, isSticker } from '../../lib/botones/pieza';
import { TECHS } from '../../lib/productos/catalogo';
import { ROLLS, isMagnet, messageOf, needsOf, type Box, type Group, type Line, type Measured, type Roll } from '../../lib/productos/materiales';
import { S, buttons, esc, mates, sources, toast, tune } from './state';
import { inksOf } from './make';
import { ready } from './downloads';
import { thumb } from './thumbs';

const dlg = document.querySelector<HTMLDialogElement>('[data-materials]')!;
const $ = <T extends Element = HTMLElement>(s: string) => dlg.querySelector<T>(s)!;

// ── Lo marcado y lo agregado a mano, por proyecto, en este navegador ──
interface Notes { have: string[]; extra: string[] }
const KEY = 'qillqa:lista:', ROLL_KEY = 'qillqa:rollo';
let listId = '', title = '', pieces: Design[] = [], lines: Line[] = [];
const notes = (): Notes => {
  try { const n = JSON.parse(localStorage.getItem(KEY + listId) ?? '{}'); return { have: n.have ?? [], extra: n.extra ?? [] }; } catch { return { have: [], extra: [] }; }
};
const write = (n: Notes) => localStorage.setItem(KEY + listId, JSON.stringify(n));
/** Olvida las listas de proyectos que ya no existen. */
function prune() {
  const alive = new Set(['imprimir', ...S.designs.flatMap((d) => [d.id, d.project?.id])]);
  for (const k of Object.keys(localStorage)) if (k.startsWith(KEY) && !alive.has(k.slice(KEY.length))) localStorage.removeItem(k);
}
const roll = (): Roll => { const v = Number(localStorage.getItem(ROLL_KEY)); return v in ROLLS ? (v as Roll) : 30; };

// ── Medir lo que se corta: cuesta, así que cada pieza se mide una vez ──
const measured = new Map<string, Promise<Measured>>();
const boxOf = (points: readonly (readonly [number, number])[]): Box => {
  let [x0, y0, x1, y1] = [Infinity, Infinity, 0, 0];
  for (const [x, y] of points) { x0 = Math.min(x0, x); y0 = Math.min(y0, y); x1 = Math.max(x1, x); y1 = Math.max(y1, y); }
  return points.length ? [x1 - x0, y1 - y0] : [0, 0];
};
/** Caja de lo pintado (mm), para lo que se manda a imprimir. */
function printedBox(d: Design): Box {
  const [w, h] = extent(shapeOf(d.shape)), c = flat(d, Math.max(w, h) * 2, sources), px = c.getContext('2d')!.getImageData(0, 0, c.width, c.height).data, k = w / c.width;
  let [x0, y0, x1, y1] = [c.width, c.height, 0, 0];
  for (let y = 0; y < c.height; y++) for (let x = 0; x < c.width; x++) if (px[(y * c.width + x) * 4 + 3] > 8) { x0 = Math.min(x0, x); x1 = Math.max(x1, x + 1); y0 = Math.min(y0, y); y1 = Math.max(y1, y + 1); }
  return x1 ? [(x1 - x0) * k, (y1 - y0) * k] : [w, h];
}
async function measure(d: Design): Promise<Measured> {
  if (isButton(d.shape)) return { design: d, inks: [], art: [0, 0] };
  const key = `${d.id}:${d.updated}`, old = measured.get(key);
  if (old) return { ...(await old), design: d };
  const job = ready([d]).then((): Measured => {
    if (isSticker(d.shape)) return { design: d, inks: [], art: cutSize(d, sources) };
    if (!TECHS[techOf(d)].flat) return { design: d, inks: [], art: printedBox(d) };
    const inks = inksOf(d, 4);
    return { design: d, inks: inks.map((i) => ({ name: i.name, box: boxOf(i.paths.flat()) })), art: boxOf(inks.flatMap((i) => i.paths.flat())) };
  });
  measured.set(key, job);
  return job;
}

// ── Dibujar ──
export function openNeeds(printing = false) {
  const loose = printing && !S.d.project;
  pieces = loose ? buttons().filter((x) => x.qty > 0) : mates(S.d);
  if (!pieces.length) pieces = [S.d];
  listId = loose ? 'imprimir' : (S.d.project?.id ?? S.d.id);
  title = loose ? 'Botones por imprimir' : (S.d.project?.name ?? S.d.name);
  $('[data-materials-name]').textContent = title;
  $<HTMLSelectElement>('[data-materials-roll]').value = String(roll());
  $('[data-materials-pieces]').replaceChildren(...pieces.map(pieceRow));
  $('[data-materials-list]').replaceChildren();
  $('[data-materials-send]').hidden = !('share' in navigator);
  void list();
  dlg.showModal();
}

function pieceRow(d: Design) {
  const li = document.createElement('li'), area = areaOf(d.shape), s = shapeOf(d.shape), name = esc(d.name);
  const what = area ? `${area.product.label} ${area.size.label}, ${area.product.zones[area.zoneId].toLowerCase()}` : `${s.label} de ${s.mm}`;
  li.innerHTML = `<span class="necesitas-nombre"><b>${name}</b><small>${esc(what)}</small></span>
    ${area ? '' : `<select aria-label="Cómo se arma ${name}"><option value="alfiler">Alfiler</option><option value="iman">Imán</option></select>`}
    <span class="paso"><button type="button" data-step="-1" aria-label="Una copia menos de ${name}">−</button><input type="number" min="0" max="240" inputmode="numeric" value="${d.qty}" aria-label="Copias de ${name}" /><button type="button" data-step="1" aria-label="Una copia más de ${name}">+</button></span>`;
  const pic = thumb(d, 40), input = li.querySelector('input')!, back = li.querySelector('select');
  pic.className = surfaceClass(d.shape);
  li.prepend(pic);
  const setQty = (n: number) => { tune(d, `qty:${d.id}`, { qty: Math.max(0, Math.min(240, Math.round(n) || 0)) }); if (document.activeElement !== input) input.value = String(d.qty); void list(); };
  input.addEventListener('input', () => setQty(input.valueAsNumber));
  input.addEventListener('blur', () => { input.value = String(d.qty); });
  li.querySelectorAll<HTMLButtonElement>('[data-step]').forEach((b) => b.addEventListener('click', () => setQty(d.qty + Number(b.dataset.step))));
  if (back) {
    back.value = isMagnet(d) ? 'iman' : 'alfiler';
    back.addEventListener('change', () => { tune(d, `back:${d.id}`, { back: back.value as Design['back'] }); void list(); });
  }
  return li;
}

let turn = 0;
async function list() {
  const mine = ++turn, busy = $('[data-materials-busy]');
  const waiting = window.setTimeout(() => { if (mine === turn) busy.textContent = 'Calculando…'; }, 250);
  let all: Measured[];
  try { all = await Promise.all(pieces.map(measure)); } catch (err) { console.error(err); all = []; }
  clearTimeout(waiting);
  if (mine !== turn) return;
  busy.textContent = all.length ? (pieces.some((d) => d.qty) ? '' : 'Pon cuántos vas a hacer y aquí sale la lista.') : 'No se pudo calcular. Cierra y vuelve a abrir la lista.';
  const { buy, tools } = needsOf(all, roll()), { extra } = notes();
  const groups: Group[] = extra.length ? [...buy, { title: 'Agregado por ti', lines: extra.map((text) => ({ key: `mio:${text}`, text })) }] : buy;
  lines = groups.flatMap((g) => g.lines);
  $('[data-materials-roll-row]').hidden = !lines.some((l) => /^(textil|vinil|exterior):/.test(l.key));
  $('[data-materials-list]').replaceChildren(...groups.map(groupBox));
  $('[data-materials-tools]').textContent = tools.join(' · ') || 'Nada por ahora.';
  tally();
}

function groupBox(g: Group) {
  const box = document.createElement('div'), { have } = notes();
  box.className = 'necesitas-grupo';
  box.innerHTML = `<h4>${esc(g.title)}</h4><ul role="list">${g.lines.map((l) => `<li><label class="check"><input type="checkbox" value="${esc(l.key)}"${have.includes(l.key) ? ' checked' : ''} /><span>${esc(l.text)}</span></label>${l.key.startsWith('mio:') ? `<button type="button" class="enlace" data-drop="${esc(l.text)}" aria-label="Quitar ${esc(l.text)}">Quitar</button>` : ''}</li>`).join('')}</ul>${g.note ? `<p class="nota">${esc(g.note)}</p>` : ''}`;
  return box;
}

const missing = () => { const { have } = notes(); return lines.filter((l) => !have.includes(l.key)); };
function tally() {
  const left = missing().length;
  $('[data-materials-tally]').textContent = !lines.length ? '' : left ? `Te ${left === 1 ? 'falta' : 'faltan'} ${left} de ${lines.length}` : 'Ya tienes todo.';
  $('[data-materials-copy]').textContent = left ? 'Copiar lo que falta' : 'Copiar la lista completa';
  for (const b of ['send', 'copy']) $<HTMLButtonElement>(`[data-materials-${b}]`).disabled = !lines.length;
}
const message = () => { const left = missing(); return messageOf(title, left.length ? left : lines, !left.length); };

// ── Eventos ──
$('[data-materials-list]').addEventListener('change', (e) => {
  const el = e.target as HTMLInputElement, n = notes();
  write({ ...n, have: el.checked ? [...n.have, el.value] : n.have.filter((k) => k !== el.value) });
  prune();
  tally();
});
$('[data-materials-list]').addEventListener('click', (e) => {
  const drop = (e.target as HTMLElement).closest<HTMLElement>('[data-drop]')?.dataset.drop;
  if (drop === undefined) return;
  const n = notes();
  write({ have: n.have.filter((k) => k !== `mio:${drop}`), extra: n.extra.filter((x) => x !== drop) });
  void list();
});
$<HTMLFormElement>('[data-materials-add]').addEventListener('submit', (e) => {
  e.preventDefault();
  const input = (e.currentTarget as HTMLFormElement).querySelector('input')!, text = input.value.trim(), n = notes();
  input.value = '';
  if (text && !n.extra.includes(text)) { write({ ...n, extra: [...n.extra, text] }); void list(); }
});
$('[data-materials-roll]').addEventListener('change', (e) => { localStorage.setItem(ROLL_KEY, (e.target as HTMLSelectElement).value); void list(); });
const copy = () => navigator.clipboard.writeText(message()).then(() => toast('Copiado. Pégalo en WhatsApp.'), () => void prompt('Copia la lista:', message()));
$('[data-materials-copy]').addEventListener('click', () => void copy());
$('[data-materials-send]').addEventListener('click', () => navigator.share({ text: message() }).catch((err: unknown) => { if ((err as Error).name !== 'AbortError') void copy(); }));

document.addEventListener('click', (e) => {
  const b = (e.target as HTMLElement).closest('[data-needs]');
  if (!b) return;
  const from = b.closest('dialog');
  from?.close();
  openNeeds(Boolean(from?.matches('[data-print]')));
});
