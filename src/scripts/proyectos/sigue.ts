// «Sigue con»: lo último que se guardó en este navegador; «Tus colecciones»: las que se van llenando, con cuántas llevan.
import type { Design } from '../../lib/botones/model';
import * as store from '../../lib/botones/store';
import { base } from '../../lib/materials';
import { isSerie, projectById } from '../../lib/proyectos';

const MAX = 2;
const isCollection = (d: Design) => isSerie(projectById(d.project?.from ?? ''));
const add = (d: Design) => base(`botones/?abrir=${d.id}&agregar`);

async function row(d: Design, count?: number) {
  const a = Object.assign(document.createElement('a'), { href: base(`botones/?abrir=${d.id}`) });
  const thumb = await store.getThumb(d.id).catch(() => undefined);
  const pic = document.createElement('span');
  pic.className = 'sigue-cara';
  if (thumb) pic.append(Object.assign(new Image(), { src: URL.createObjectURL(thumb), alt: '' }));
  a.append(pic, Object.assign(document.createElement('b'), { textContent: d.project?.name ?? d.name }));
  const li = document.createElement('li');
  li.append(a);
  if (count) {
    const p = projectById(d.project!.from!)!;
    a.append(Object.assign(document.createElement('small'), { textContent: count === 1 ? '1 pieza' : `${count} piezas` }));
    li.append(Object.assign(document.createElement('a'), { href: add(d), className: 'sigue-mas', textContent: p.serie!.add }));
  }
  return li;
}

/** Las piezas de un proyecto cuentan como una cosa; la más reciente da la cara. */
function grouped(list: Design[]) {
  const groups = new Map<string, Design[]>();
  for (const d of list) { const id = d.project?.id ?? d.id; groups.set(id, [...(groups.get(id) ?? []), d]); }
  return [...groups.values()];
}

/** Devuelve si hay alguna colección empezada. */
export async function resume(box: HTMLElement, series: HTMLElement, items: HTMLElement[]): Promise<boolean> {
  const mine = (await store.allDesigns().catch((): Design[] => [])).filter((d) => !d.template).sort((a, b) => b.updated - a.updated);
  if (!mine.length) return false;

  const groups = grouped(mine), going = groups.filter(([d]) => isCollection(d)), last = groups.filter(([d]) => !isCollection(d)).slice(0, MAX);
  series.querySelector('ul')!.replaceChildren(...(await Promise.all(going.map((list) => row(list[0], list.length)))));
  series.hidden = !going.length;
  box.querySelector('ul')!.replaceChildren(...(await Promise.all(last.map(([d]) => row(d)))));
  box.hidden = !last.length;

  for (const li of items) {
    const id = li.querySelector<HTMLElement>('[data-project]')?.dataset.project;
    const list = id && groups.find(([d]) => d.project?.from === id || projectById(d.project?.from ?? '')?.version?.de === id);
    if (!list) continue;
    li.querySelector('small')!.textContent += li.dataset.add ? `, llevas ${list.length}` : ', ya empezado';
    if (li.dataset.add) li.dataset.more = add(list[0]);
  }
  return going.length > 0;
}
