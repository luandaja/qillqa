// Menú de arriba «Producto y medida»: botón (formas de la botonera) o un producto con sus tallas y modelos.
import { shapeIcon, type ShapeId } from '../../lib/botones/config';
import type { Cut } from '../../lib/botones/model';
import { recut, reshape, type Reshaped } from '../../lib/botones/reshape';
import { CUTS } from '../../lib/botones/troquel';
import { TEMPLATES, ownCut, ownFor } from '../../lib/botones/templates';
import type { ProductId } from '../../lib/productos/catalogo';
import { onOwnSizes, ownSize } from '../../lib/productos/medidas';
import { areaIn, areaOf, isButton, isSurface, ownArea, shapeOf, type SurfaceId } from '../../lib/productos/superficies';
import { closePop, popOpen, togglePop } from './controls';
import { openEditor, renderOwn, wireEditor } from './medida-a-mano';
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
  if (area?.size.own && areaOf(from)?.product === area.product) return `Ahora «${area.size.label}»: ${sh.size.toLowerCase()}.`;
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

/* ---------- medida a mano: el menú cambia a un formulario y vuelve ---------- */

const editor = $('[data-medida-editor]'), list = [...menu.children].filter((el) => el !== editor) as HTMLElement[];
function editing(on: boolean) {
  editor.hidden = !on;
  list.forEach((el) => el.classList.toggle('fuera', on));
  menu.setAttribute('aria-labelledby', on ? 'medida-t' : 'forma-t');
}
function edit(product: ProductId, own?: string) {
  editing(true);
  openEditor(editor, product, own);
}
wireEditor(editor, {
  use: (id) => { pending = id === S.d.shape ? null : id; closePop('done'); },
  back: () => {
    editing(false);
    renderOwn(menu);
    mark(S.d.shape);
    menu.querySelector<HTMLElement>(`[data-sizes]:not([hidden]) [data-medida-abrir]`)?.focus();
  },
});
menu.addEventListener('click', (e) => {
  const b = (e.target as Element).closest<HTMLButtonElement>('[data-medida-abrir], [data-medida-editar]');
  if (!b) return;
  const product = b.closest<HTMLElement>('[data-sizes]')!.dataset.sizes as ProductId;
  edit(product, b.dataset.medidaEditar || undefined);
});
/** Desde el inspector: abre el menú ya en el formulario. */
document.addEventListener('click', (e) => {
  if (!(e.target as Element).closest('[data-medida-inspector]')) return;
  const area = areaOf(S.d.shape);
  if (!area) return;
  if (!popOpen(menu)) trigger.click();
  edit(area.product.id);
});
onOwnSizes(() => { renderOwn(menu); sync(); });
/** La medida marcada: para un producto, el radio dice la talla y se conserva la zona si existe. Una guardada es `own:id`. */
const valueOf = (id: SurfaceId) => {
  const a = areaOf(id);
  return !a ? id : a.size.own ? `own:${a.size.own}` : a.size.from ? `${a.product.id}:a-medida` : `${a.product.id}:${a.size.id}`;
};
function surfaceFor(value: string): SurfaceId {
  if (isSurface(value) && isButton(value)) return value;
  const now = areaOf(S.d.shape), own = value.startsWith('own:') ? ownSize(value.slice(4)) : undefined;
  if (own) return ownArea(own, now?.product.id === own.product ? now.zoneId : undefined);
  const [product, size] = value.split(':') as [ProductId, string];
  if (size === 'a-medida') return S.d.shape;
  return areaIn(product, size, now?.product.id === product ? now.zoneId : undefined);
}
const mark = (id: SurfaceId) => menu.querySelectorAll<HTMLInputElement>('[name="forma"]').forEach((r) => (r.checked = r.value === valueOf(id)));

trigger.addEventListener('click', () => {
  togglePop({
    trigger, panel: menu, width: 348, tall: 560,
    onClose: (how) => {
      const want = pending;
      pending = null;
      editing(false);
      if (how === 'esc' || !want) { mark(S.d.shape); showKind(kindOf(S.d.shape)); } else setSurface(want);
    },
  });
  if (!menu.hidden) { renderOwn(menu); mark(S.d.shape); menu.querySelector<HTMLInputElement>('[name="forma"]:checked')?.focus(); }
});
menu.addEventListener('pointerdown', () => (byPointer = true));
menu.addEventListener('keydown', (e) => {
  byPointer = false;
  if (e.key === 'Enter' && (e.target as Element).matches('input[type="radio"]')) { e.preventDefault(); closePop('done'); }
});
menu.addEventListener('change', (e) => {
  const r = e.target as HTMLInputElement;
  if (!r.checked || (r.name !== 'forma' && r.name !== 'producto')) return;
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

