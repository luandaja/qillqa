// Piezas de interfaz compartidas: un popover a la vez (anclado y con posición fija) y campos numéricos.

/* ---------- popover ---------- */

export type CloseHow = 'esc' | 'outside' | 'done';
interface Open { trigger: HTMLElement; panel: HTMLElement; width?: number; /** Alto máximo: pasado eso, se desplaza por dentro. */ tall?: number; onClose?: (how: CloseHow) => void }
let current: Open | null = null;

/** Pone el panel debajo del disparador (o encima si no cabe), dentro de la ventana. */
function place({ trigger, panel, width, tall = 440 }: Open) {
  const r = trigger.getBoundingClientRect();
  const vw = document.documentElement.clientWidth, vh = window.innerHeight;
  const w = Math.min(width ?? panel.offsetWidth, vw - 16);
  if (width) panel.style.width = `${w}px`;
  const left = Math.max(8, Math.min(r.left, vw - w - 8));
  const below = vh - r.bottom - 12, above = r.top - 12;
  const up = below < 220 && above > below;
  panel.style.left = `${left}px`;
  panel.style.maxHeight = `${Math.max(160, Math.min(tall, up ? above : below))}px`;
  if (up) { panel.style.top = ''; panel.style.bottom = `${vh - r.top + 4}px`; }
  else { panel.style.bottom = ''; panel.style.top = `${r.bottom + 4}px`; }
}

export function openPop(o: Open) {
  if (current) closePop('outside');
  current = o;
  o.panel.hidden = false;
  o.panel.classList.add('pop');
  o.trigger.setAttribute('aria-expanded', 'true');
  place(o);
}

export function closePop(how: CloseHow = 'done') {
  const o = current;
  if (!o) return;
  current = null;
  o.panel.hidden = true;
  o.trigger.setAttribute('aria-expanded', 'false');
  o.onClose?.(how);
  if (how !== 'outside' && o.trigger.isConnected) o.trigger.focus();
}

export const popOpen = (panel?: HTMLElement) => (panel ? current?.panel === panel : Boolean(current));

export function togglePop(o: Open) {
  if (current?.panel === o.panel) closePop('done');
  else openPop(o);
}

document.addEventListener('pointerdown', (e) => {
  if (!current) return;
  const t = e.target as Node;
  if (current.panel.contains(t) || current.trigger.contains(t)) return;
  closePop('outside');
}, true);
document.addEventListener('keydown', (e) => {
  if (!current || e.key !== 'Escape') return;
  e.preventDefault();
  e.stopPropagation();
  closePop('esc');
}, true);
document.addEventListener('focusin', (e) => {
  if (!current) return;
  const t = e.target as Node;
  if (!current.panel.contains(t) && !current.trigger.contains(t)) closePop('outside');
});
const replace = () => { if (current) { if (!current.trigger.isConnected) closePop('outside'); else place(current); } };
window.addEventListener('resize', replace);
document.addEventListener('scroll', (e) => { if (current && !current.panel.contains(e.target as Node)) replace(); }, true);

/* ---------- números ---------- */

/** Decimales que pide un paso: 1 → 0, 0,5 → 1, 0,05 → 2. */
export const decimals = (step: number) => (Number.isInteger(step) ? 0 : Math.min(3, String(step).split('.')[1]?.length ?? 1));
/** Acepta coma o punto decimal. */
export const parseNum = (s: string) => Number(s.trim().replace(',', '.').replace(/[^\d.+-]/g, '') || 'x');
export const fmtNum = (n: number, step: number) => {
  const d = decimals(step);
  return String(Number(n.toFixed(d)));
};
export const clamp = (v: number, min: number, max: number) => Math.max(min, Math.min(max, v));

/** ↑/↓ = un paso, con Shift diez. Devuelve el cambio o 0. */
export const arrowStep = (e: KeyboardEvent, step: number) =>
  e.key === 'ArrowUp' ? step * (e.shiftKey ? 10 : 1) : e.key === 'ArrowDown' ? -step * (e.shiftKey ? 10 : 1) : 0;
