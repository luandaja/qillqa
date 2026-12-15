// Piezas que repiten los paneles: la tarjeta con miniatura y la fila de filtros.
import type { Design } from '../../lib/botones/model';
import { hasScene } from '../../lib/mockups/producto';
import { slug } from '../../lib/texto';
import { surfaceClass } from '../../lib/productos/superficies';
import { loadFonts } from './state';
import { productThumb, thumb } from './thumbs';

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

/** Tarjeta para usar un diseño. Un producto se ve puesto (en cuanto carga su render). */
export function card(d: Design, name: string, onPick: () => void, tag = '', off = false) {
  const li = document.createElement('li');
  li.className = off ? 'tarjeta no-cabe' : 'tarjeta';
  const b = Object.assign(document.createElement('button'), { type: 'button', className: 'tarjeta-boton' });
  b.setAttribute('aria-label', `Usar ${name}${tag ? ` (${tag})` : ''}`);
  const draw = () => Object.assign(thumb(d, 96), { className: surfaceClass(d.shape) });
  const pic = draw();
  b.append(pic, Object.assign(document.createElement('span'), { textContent: name }));
  if (hasScene(d)) void productThumb(d, 132, () => pic.isConnected).then((c) => { c.className = 'puesto'; pic.replaceWith(c); }).catch(() => {});
  // una letra que recién llega: sin esto la miniatura se quedaría con la de reemplazo
  else void loadFonts([d]).then((late) => { if (late && pic.isConnected) pic.replaceWith(draw()); });
  if (tag) b.append(Object.assign(document.createElement('small'), { className: 'tarjeta-marca', textContent: tag }));
  b.addEventListener('click', onPick);
  li.append(b);
  return li;
}
