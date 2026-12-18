// Miniaturas que se eligen mirándolas: cómo queda la pieza con cada modelo u opción. Armar y dibujar cada una cuesta, y hay fichas con
// decenas (39 en el Perú): se piden todas, pero se pintan de a pocas por cuadro, en el orden en que se ven, para que la ficha abra al
// instante. Por casilla manda el último pedido; al llegar sus letras y fotos, se repinta.
import { surfaceClass } from '../../lib/productos/superficies';
import type { Design } from '../../lib/botones/model';
import { ensurePhotos, loadFonts } from './state';
import { thumb } from './thumbs';

const pending = new Map<Element, () => Design>(), shownIn = new WeakMap<Element, Design>();
let pumping = false;
function put(el: Element, d: Design) {
  const pic = thumb(d, 88);
  pic.className = surfaceClass(d.shape);
  el.replaceChildren(pic);
  shownIn.set(el, d);
}
function pump() {
  pumping = false;
  const end = performance.now() + 8, done: [Element, Design][] = [];
  for (const [el, make] of pending) {
    pending.delete(el);
    // se cerró la ficha, se pasó a otra parte o se volvió a armar
    if (!el.isConnected || !el.closest('details')?.open || el.closest('[hidden]')) continue;
    const d = make();
    put(el, d);
    done.push([el, d]);
    if (performance.now() > end) break;
  }
  if (done.length) {
    const list = done.map(([, d]) => d);
    void Promise.all([ensurePhotos(list), loadFonts(list)]).then(([, more]) => {
      for (const [el, d] of done) if (el.isConnected && shownIn.get(el) === d && !pending.has(el) && (more || d.layers.some((l) => l.type === 'image'))) put(el, d);
    });
  }
  if (pending.size) { pumping = true; requestAnimationFrame(pump); }
}
/** Pinta las casillas de `box` que digan `data-mold` con cada `id`. */
export function paint(box: HTMLElement, list: { id: string; make: () => Design }[]) {
  for (const { id, make } of list) {
    const el = box.querySelector(`[data-mold="${CSS.escape(id)}"]`);
    if (el) pending.set(el, make);
  }
  if (!pumping) pump();
}
