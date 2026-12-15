// Galería de proyectos: filtra por producto y pinta cada miniatura recién cuando se acerca a la pantalla.
import type { Design } from '../../lib/botones/model';
import { hasScene, type Crop } from '../../lib/mockups/producto';
import { surfaceClass } from '../../lib/productos/superficies';
import { byDate, dayLabel, nextOf, waitLabel } from '../../lib/proyectos/fechas';
import { homeOf, openPiece, openProject, projectById, templateById } from '../../lib/proyectos';
import { ensureFonts, ensurePhotos, rasterAssets } from '../botones/state';
import { faceThumb, productThumb } from '../botones/thumbs';

const $$ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => [...r.querySelectorAll<T>(s)];

/* ---------- calendario ---------- */

const today = new Date();
for (const el of $$('[data-when]')) el.textContent = dayLabel(nextOf(el.dataset.when!, today)!.date);
for (const el of $$('[data-wait]')) { const n = nextOf(el.dataset.wait!, today)!; el.textContent = `${dayLabel(n.date)}, ${waitLabel(n.days)}`; }
// si pasó una fecha desde que se publicó, su estante baja: se reordena solo entonces, para no mover la página
const shelves = $$('[data-shelf]'), sorted = byDate(shelves, (x) => x.dataset.shelf!, today);
if (sorted.some((x, i) => x !== shelves[i])) {
  const nav = document.querySelector('.proy-ocasiones')!, end = document.querySelector('[data-empty]')!;
  for (const x of sorted) { end.before(x); nav.append(document.querySelector(`[data-jump="${x.id}"]`)!); }
}

/* ---------- miniaturas ---------- */

rasterAssets(420);

async function picture(d: Design, px: number, crop?: Crop): Promise<HTMLCanvasElement> {
  await Promise.all([ensurePhotos([d]), ensureFonts([d])]);
  const worn = hasScene(d) && (await productThumb(d, px, undefined, crop).catch(() => undefined));
  const c = worn || faceThumb(d, Math.round(px * Math.min(2, devicePixelRatio)));
  c.className = worn ? 'puesto' : surfaceClass(d.shape);
  return c;
}
async function paint(el: HTMLElement) {
  const project = el.dataset.project ? projectById(el.dataset.project) : undefined;
  if (project) {
    // en un grupo todos llevan lo mismo: se muestra de cerca lo que cambia. En un set, qué productos trae
    const pieces = openProject(project, templateById), crop = project.kind === 'familia' ? 'tight' : undefined;
    return el.replaceChildren(...(await Promise.all(pieces.slice(0, 4).map((d) => picture(d, 220, crop)))));
  }
  const t = templateById(el.dataset.template ?? '');
  if (t) el.replaceChildren(await picture(openPiece(t, { on: homeOf(t) }), 220));
}
const seen = new IntersectionObserver((hits) => {
  for (const { isIntersecting, target } of hits) {
    if (!isIntersecting) continue;
    seen.unobserve(target);
    void paint(target as HTMLElement);
  }
}, { rootMargin: '500px 0px' });
$$('[data-project], [data-template]').forEach((el) => seen.observe(el));

/* ---------- filtro por producto ---------- */

/** Plantillas a la vista por ocasión antes de «Ver más». */
const FIRST = 10;
const open = new Set<string>();
let only = '';

function apply() {
  let any = false;
  for (const shelf of $$('[data-shelf]')) {
    const items = $$('li[data-kind]', shelf), full = open.has(shelf.id);
    const match = (li: HTMLElement) => !only || li.dataset.kind === only || li.dataset.set === only;
    // el límite es de las que pasan el filtro, no de las primeras de la lista
    const sets = items.filter((li) => li.dataset.kind === 'proyecto'), singles = items.filter((li) => li.dataset.kind !== 'proyecto').filter(match);
    sets.forEach((li) => (li.hidden = !match(li)));
    items.filter((li) => li.dataset.kind !== 'proyecto').forEach((li) => (li.hidden = !singles.includes(li) || (!full && singles.indexOf(li) >= FIRST)));
    const more = shelf.querySelector<HTMLButtonElement>('[data-more]')!, left = singles.length - FIRST;
    more.hidden = left <= 0;
    more.textContent = full ? 'Ver menos' : `Ver ${left} más`;
    more.setAttribute('aria-expanded', String(full));
    shelf.hidden = !sets.some(match) && !singles.length;
    document.querySelector<HTMLElement>(`[data-jump="${shelf.id}"]`)!.hidden = shelf.hidden;
    any ||= !shelf.hidden;
  }
  document.querySelector<HTMLElement>('[data-empty]')!.hidden = any;
}
document.querySelector('[data-filter]')!.addEventListener('change', (e) => { only = (e.target as HTMLInputElement).value; apply(); });
document.addEventListener('click', (e) => {
  const shelf = (e.target as HTMLElement).closest('[data-more]')?.closest<HTMLElement>('[data-shelf]');
  if (!shelf) return;
  if (!open.delete(shelf.id)) open.add(shelf.id);
  apply();
});
// al volver atrás el navegador recuerda el filtro marcado
only = document.querySelector<HTMLInputElement>('[data-filter] input:checked')?.value ?? '';
apply();
