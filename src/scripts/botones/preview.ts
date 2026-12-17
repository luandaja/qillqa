// «En el producto»: el diseño puesto en el polo, el vaso o el auto, en vivo. Una miniatura en la esquina del lienzo y,
// al tocarla (o con el selector), la vista grande. Los botones ya se ven como son: aquí no aparece nada.
import { hasScene, onProduct } from '../../lib/mockups/producto';
import { areaOf } from '../../lib/productos/superficies';
import { fit, view } from './stage';
import { ensureFonts, ensurePhotos, S, on, sources } from './state';

const $ = <T extends Element = HTMLElement>(s: string) => document.querySelector<T>(s)!;
const host = $('[data-stage]');
const switcher = $('[data-views]'), mini = $<HTMLButtonElement>('[data-mini]'), big = $('[data-worn]');
let worn = false;

function setWorn(next: boolean) {
  worn = next;
  switcher.querySelectorAll<HTMLInputElement>('input').forEach((r) => (r.checked = (r.value === 'producto') === worn));
  draw();
}
switcher.addEventListener('change', (e) => setWorn((e.target as HTMLInputElement).value === 'producto'));
mini.addEventListener('click', () => { setWorn(true); switcher.querySelector<HTMLInputElement>('input:checked')?.focus(); });

let wanted = 0;
/** Pinta en la vista que se usa; si llega otro cambio mientras tanto, gana el último. */
async function draw() {
  const turn = ++wanted, there = hasScene(S.d), open = there && worn;
  switcher.hidden = !there;
  const was = mini.hidden;
  mini.hidden = !there || open;
  big.hidden = !open;
  if (was !== mini.hidden && !open && view.fitted) fit();
  if (!there) return;
  $('[data-views-name]').textContent = areaOf(S.d.shape)!.product.worn;
  const box = open ? big : mini, dpr = Math.min(2, window.devicePixelRatio || 1);
  try {
    await Promise.all([ensurePhotos([S.d]), ensureFonts([S.d])]);
    const c = await onProduct(S.d, (open ? Math.min(host.clientWidth, host.clientHeight * 1.5) : 168) * dpr, sources, open ? 'whole' : 'place');
    if (turn === wanted) box.replaceChildren(c);
  } catch (err) {
    // sin el render (sin conexión, sin WebGL) se sigue diseñando en el lienzo
    console.warn('vista del producto:', err);
    if (turn !== wanted) return;
    switcher.hidden = mini.hidden = big.hidden = true;
  }
}

let timer = 0;
on(['change', 'drag', 'open', 'photos'], () => {
  clearTimeout(timer);
  timer = window.setTimeout(() => void draw(), worn ? 40 : 140);
});
// otro diseño se abre para editarlo, no para mirarlo
on('open', () => { if (worn) setWorn(false); });
new ResizeObserver(() => { if (worn) void draw(); }).observe(host);
