// Color de la mesa donde se apoya el diseño: solo cambia lo que se ve al editar, nunca lo que se imprime.
// Sirve para distinguir capas claras u oscuras que se salen de la pieza. Se recuerda en este navegador.
import { luma } from '../../lib/botones/color';
import { togglePop } from './controls';

const $ = <T extends Element = HTMLElement>(s: string) => document.querySelector<T>(s)!;
const KEY = 'qillqa:botones:mesa', GREEN = '#25594b';
const stage = $('[data-stage]'), trigger = $<HTMLButtonElement>('[data-mat]'), panel = $('[data-mat-pop]'), other = $<HTMLInputElement>('[data-mat-other]');

function paintMat(color: string) {
  const c = /^#[0-9a-f]{6}$/i.test(color) ? color.toLowerCase() : GREEN, light = luma(c) > 140;
  // la cuadrícula y la leyenda se leen sobre cualquier color
  const look: Record<string, string> = light
    ? { '--mat-line': 'rgb(24 33 29 / 0.11)', '--mat-line-strong': 'rgb(24 33 29 / 0.26)', '--mat-ink': '#18211d' }
    : { '--mat-line': '', '--mat-line-strong': '', '--mat-ink': '' };
  for (const [k, v] of Object.entries({ '--mat': c, ...look })) stage.style.setProperty(k, v);
  const swatches = [...panel.querySelectorAll<HTMLElement>('[data-mat-color]')];
  swatches.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.matColor === c)));
  // un color propio se ve en su muestra
  const own = !swatches.some((b) => b.dataset.matColor === c), mas = other.closest('label')!;
  mas.classList.toggle('puesta', own);
  mas.style.setProperty('--c', c);
  other.value = c;
  return c;
}
const keep = (color: string) => {
  const c = paintMat(color);
  try { localStorage.setItem(KEY, c); } catch { /* sin espacio: vale hasta cerrar */ }
};

paintMat(localStorage.getItem(KEY) ?? GREEN);
trigger.addEventListener('click', () => {
  togglePop({ trigger, panel, width: 264 });
  if (!panel.hidden) (panel.querySelector<HTMLElement>('[aria-pressed="true"]') ?? other).focus({ preventScroll: true });
});
panel.addEventListener('click', (e) => {
  const b = (e.target as HTMLElement).closest<HTMLElement>('[data-mat-color]');
  if (b) keep(b.dataset.matColor!);
});
other.addEventListener('input', () => keep(other.value));
