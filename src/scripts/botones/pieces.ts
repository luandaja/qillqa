// Tira «piezas del proyecto»: las piezas de un set o una pareja, para pasar de una a otra sin salir del lienzo.
import { areaOf, shapeOf, surfaceClass } from '../../lib/productos/superficies';
import { hasScene } from '../../lib/mockups/producto';
import type { Design } from '../../lib/botones/model';
import { S, ensureFonts, ensurePhotos, esc, mates, on, open } from './state';
import { productThumb, thumb } from './thumbs';

const strip = document.querySelector<HTMLElement>('[data-pieces]')!;
/** Cambia cuando hay que volver a dibujar las miniaturas. */
const keyOf = (list: Design[]) => list.map((x) => `${x.id}:${x.updated}`).join();
let shown = '';

function draw() {
  const list = mates(S.d), key = keyOf(list);
  strip.hidden = list.length < 2;
  if (key !== shown) { shown = key; build(list); }
  strip.querySelectorAll<HTMLElement>('[data-piece]').forEach((b) => b.setAttribute('aria-current', String(b.dataset.piece === S.d.id)));
}
function build(list: Design[]) {
  if (list.length < 2) return strip.replaceChildren();
  const title = document.createElement('p');
  title.innerHTML = esc(list[0].project!.name);
  strip.replaceChildren(title, ...list.map(button), needsButton());
}
const needsButton = () => {
  const b = Object.assign(document.createElement('button'), { type: 'button', className: 'piezas-lista', textContent: 'Lo que necesitas' });
  b.dataset.needs = '';
  return b;
};
function button(d: Design) {
  const b = Object.assign(document.createElement('button'), { type: 'button', title: d.name });
  b.dataset.piece = d.id;
  b.setAttribute('aria-label', `Pieza ${d.name}, ${areaOf(d.shape)?.product.label ?? shapeOf(d.shape).label}`);
  const pic = thumb(d, 40);
  pic.className = surfaceClass(d.shape);
  b.append(pic);
  if (hasScene(d)) void productThumb(d, 48, () => pic.isConnected).then((c) => pic.replaceWith(c)).catch(() => {});
  // un botón se vuelve a pintar cuando ya están sus dibujos y letras
  else void Promise.all([ensurePhotos([d]), ensureFonts([d])]).then(() => { const c = thumb(d, 40); c.className = pic.className; pic.replaceWith(c); });
  b.addEventListener('click', () => open(b.dataset.piece!));
  return b;
}

let timer = 0;
on(['open', 'library', 'photos'], () => { clearTimeout(timer); timer = window.setTimeout(draw, 80); });
