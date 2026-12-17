// Menú de arriba «Producto y medida»: botón (formas de la botonera) o un producto con sus tallas y modelos.
import { shapeIcon, type ShapeId } from '../../lib/botones/config';
import type { Cut } from '../../lib/botones/model';
import { recut, reshape, type Reshaped } from '../../lib/botones/reshape';
import { CUTS } from '../../lib/botones/troquel';
import { TEMPLATES, ownCut, ownFor } from '../../lib/botones/templates';
import type { ProductId } from '../../lib/productos/catalogo';
import { areaIn, areaOf, isButton, isSurface, shapeOf, type SurfaceId } from '../../lib/productos/superficies';
import { closePop, togglePop } from './controls';
import { S, commit, on, say, shape, toast, undo } from './state';
import { fit } from './stage';
import { aspectOf } from './ops';

const $ = <T extends Element = HTMLElement>(s: string) => document.querySelector<T>(s)!;
const trigger = $<HTMLButtonElement>('[data-shape-btn]');
const menu = $('[data-shape-menu]');

/* ---------- cambiar ---------- */

/** Pasa el diseño abierto a otra superficie: lo que llenaba la pieza la sigue llenando. */
export function setSurface(id: SurfaceId) {
  if (id === S.d.shape) return;
  const from = S.d.shape;
  const own = ownFor(S.d, id, TEMPLATES);
  if (own) Object.assign(S.d, { shape: id, bg: own.bg, layers: own.layers });
  const done = own ? { moved: 0, frameHidden: false } : reshape(S.d, id, aspectOf);
  commit();
  fit();
  toast(tell(from, id, done), undo);
}

/** La forma de un sticker: fija, con su fondo, o (sin `cut`) la de su propio dibujo. */
export function setCut(cut?: Cut) {
  if (cut === S.d.cut) return;
  // en un proyecto las capas siguen unidas a las de las otras piezas: ahí se acomodan las que hay
  const own = cut && !S.d.layers.some((l) => l.link) ? ownCut(S.d, cut, TEMPLATES) : undefined;
  if (own) Object.assign(S.d, { cut, bg: own.bg, layers: own.layers });
  else recut(S.d, cut, aspectOf);
  commit();
  fit();
  say(cut ? `Sticker ${CUTS[cut].toLowerCase()}.` : 'El corte sigue al dibujo.');
}

function tell(from: SurfaceId, to: SurfaceId, { frameHidden, moved }: Reshaped) {
  const sh = shape(), area = areaOf(to);
  if (frameHidden) {
    const why = area ? `${area.product.label}: aquí no hay marco` : 'El corazón no lleva marco';
    return `${why} (queda guardado por si vuelves a otra forma)${moved ? '; sus textos quedaron rectos, adentro' : ''}.`;
  }
  if (area?.product.contour && areaOf(from)?.product !== area.product) return 'Sticker: se corta siguiendo el dibujo. Con «Forma», a la derecha, queda redondo o cuadrado y con su fondo.';
  if (area) return areaOf(from)?.product === area.product ? `Ahora ${sh.size.toLowerCase()}.` : `Ahora es ${area.product.label.toLowerCase()}: se ve sin fondo, sobre su color.`;
  if (sh.heart) return 'Corazón: el centro de arriba y la punta recortan más que un círculo. Mira las guías.';
  return `Ahora ${sh.label.toLowerCase()} de ${sh.mm}.${sh.round && sh.face < 58 ? ' Revisa que los textos se lean.' : ''}`;
}

/* ---------- menú ---------- */

// Con el mouse, elegir aplica y cierra. Con el teclado, las flechas solo marcan: se aplica con Enter o al salir,
// y Escape lo deja como estaba (así no hay un paso de «Deshacer» ni un aviso por cada flecha).
let pending: SurfaceId | null = null;
let byPointer = false;

const kindOf = (id: SurfaceId): ProductId | 'boton' => areaOf(id)?.product.id ?? 'boton';
/** Solo se ven las medidas del producto elegido. */
function showKind(kind: string) {
  menu.querySelectorAll<HTMLInputElement>('[name="producto"]').forEach((r) => (r.checked = r.value === kind));
  menu.querySelectorAll<HTMLElement>('[data-sizes]').forEach((el) => (el.hidden = el.dataset.sizes !== kind));
}
/** La medida marcada: para un producto, el radio dice la talla y se conserva la zona si existe. */
const valueOf = (id: SurfaceId) => { const a = areaOf(id); return a ? `${a.product.id}:${a.size.id}` : id; };
function surfaceFor(value: string): SurfaceId {
  if (isSurface(value) && isButton(value)) return value;
  const [product, size] = value.split(':') as [ProductId, string], now = areaOf(S.d.shape);
  return areaIn(product, size, now?.product.id === product ? now.zoneId : undefined);
}
const mark = (id: SurfaceId) => menu.querySelectorAll<HTMLInputElement>('[name="forma"]').forEach((r) => (r.checked = r.value === valueOf(id)));

trigger.addEventListener('click', () => {
  togglePop({
    trigger, panel: menu, width: 348, tall: 560,
    onClose: (how) => {
      const want = pending;
      pending = null;
      if (how === 'esc' || !want) { mark(S.d.shape); showKind(kindOf(S.d.shape)); } else setSurface(want);
    },
  });
  if (!menu.hidden) menu.querySelector<HTMLInputElement>('[name="forma"]:checked')?.focus();
});
menu.addEventListener('pointerdown', () => (byPointer = true));
menu.addEventListener('keydown', (e) => {
  byPointer = false;
  if (e.key === 'Enter') { e.preventDefault(); closePop('done'); }
});
menu.addEventListener('change', (e) => {
  const r = e.target as HTMLInputElement;
  if (!r.checked) return;
  if (r.name === 'producto') { showKind(r.value); return; }
  const want = surfaceFor(r.value);
  pending = want === S.d.shape ? null : want;
  if (byPointer) closePop('done');
  byPointer = false;
});

/* ---------- lo que dice la barra ---------- */

function sync() {
  const id = S.d.shape, sh = shapeOf(id), area = areaOf(id);
  mark(id);
  showKind(kindOf(id));
  // «Polo M», pero «Trucker» o «Geely Coolray»: el dibujo ya dice qué producto es
  const name = area ? (area.product.sizeAlone ? '' : area.product.label) : sh.label, size = area ? area.size.label : sh.mm;
  $('[data-size]').textContent = sh.size;
  $('[data-shape-name]').textContent = name;
  $('[data-shape-mm]').textContent = size;
  trigger.setAttribute('aria-label', `Producto y medida: ${area?.product.label ?? name} ${size}`);
  const ico = $('[data-shape-ico]');
  if (ico.dataset.id === id) return;
  ico.dataset.id = id;
  ico.innerHTML = isButton(id) ? shapeIcon(id as ShapeId, 18 / sh.face) : menu.querySelector(`[name="producto"][value="${area!.product.id}"] + .producto-ico`)?.innerHTML ?? '';
}
on(['change', 'open'], sync);

