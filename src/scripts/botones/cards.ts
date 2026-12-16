// Piezas que repiten los paneles: la tarjeta con miniatura y la fila de filtros.
import type { Design } from '../../lib/botones/model';
import { hasScene } from '../../lib/mockups/producto';
import { slug } from '../../lib/texto';
import { surfaceClass } from '../../lib/productos/superficies';
import { ensurePhotos, loadFonts, on } from './state';
import { blankThumb, productThumb, thumb } from './thumbs';

/** El filtro que no filtra. */
export const ALL = 'Todas';

interface Chips { label: string; values: string[]; current: string; pick: (v: string) => void; /** Panel donde va (para no repetir ids). */ scope: string }
/** Fila de filtros de una sola elección; al elegir, quien la usa la redibuja y el foco vuelve al elegido. */
export function chipRow({ label, values, current, pick, scope }: Chips) {
  const row = Object.assign(document.createElement('div'), { className: 'filtro-fila' });
  const id = `filtro-${slug(label)}-${scope}`;
  row.innerHTML = `<span class="filtro-eti" id="${id}">${label}</span>`;
  const bar = Object.assign(document.createElement('div'), { className: 'estilos' });
  bar.setAttribute('role', 'group');
  bar.setAttribute('aria-labelledby', id);
  for (const v of [ALL, ...values]) {
    const b = Object.assign(document.createElement('button'), { type: 'button', textContent: v });
    b.setAttribute('aria-pressed', String(v === current));
    b.addEventListener('click', () => {
      pick(v);
      document.querySelector<HTMLElement>(`[aria-labelledby="${id}"] [aria-pressed="true"]`)?.focus();
    });
    bar.append(b);
  }
  row.append(bar);
  return row;
}

/** Un diseño que se arma recién cuando su tarjeta se acerca a la vista: armar cientos de una vez congela el editor. */
export interface Later { shape: Design['shape']; make: () => Design }
const PX = 96;
const arriving = new WeakMap<Element, () => void>();
const near = new IntersectionObserver((list) => {
  for (const { isIntersecting, target } of list) if (isIntersecting) { near.unobserve(target); arriving.get(target)?.(); }
  // la lista se desliza dentro del panel: `scrollMargin` es lo que la adelanta ahí (sin él, se pinta al asomar)
}, { rootMargin: '300px', scrollMargin: '400px' } as IntersectionObserverInit);
/** Tarjetas ya pintadas que llevan imágenes: se repintan cuando llega una que faltaba. */
const pictured = new Set<{ li: HTMLElement; paint: () => void }>();
let late = 0;
on('photos', () => {
  clearTimeout(late);
  late = window.setTimeout(() => { for (const x of pictured) x.li.isConnected ? x.paint() : pictured.delete(x); }, 60);
});

/** Tarjeta para usar un diseño. Un producto se ve puesto (en cuanto carga su render). */
export function card(from: Design | Later, name: string, onPick: () => void, tag = '', off = false) {
  const li = document.createElement('li');
  li.className = off ? 'tarjeta no-cabe' : 'tarjeta';
  const b = Object.assign(document.createElement('button'), { type: 'button', className: 'tarjeta-boton' });
  b.setAttribute('aria-label', `Usar ${name}${tag ? ` (${tag})` : ''}`);
  let pic = blankThumb(from.shape, PX);
  const put = (c: HTMLCanvasElement) => { pic.replaceWith(c); pic = c; };
  b.append(pic, Object.assign(document.createElement('span'), { textContent: name }));
  const fill = (d: Design) => {
    const paint = () => put(Object.assign(thumb(d, PX), { className: surfaceClass(d.shape) }));
    paint();
    if (hasScene(d)) return void productThumb(d, 132, () => pic.isConnected).then((c) => { c.className = 'puesto'; put(c); }).catch(() => {});
    if (d.layers.some((l) => l.type === 'image' || (l.type === 'shape' && l.surface?.kind === 'photo'))) { pictured.add({ li, paint }); void ensurePhotos([d]); }
    // una letra que recién llega: sin esto la miniatura se quedaría con la de reemplazo
    void loadFonts([d]).then((late) => { if (late && pic.isConnected) paint(); });
  };
  if ('make' in from) { arriving.set(li, () => fill(from.make())); near.observe(li); }
  else fill(from);
  if (tag) b.append(Object.assign(document.createElement('small'), { className: 'tarjeta-marca', textContent: tag }));
  b.addEventListener('click', onPick);
  li.append(b);
  return li;
}
