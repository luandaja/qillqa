// «Sigue con»: lo último que se guardó en este navegador, y qué proyectos ya se empezaron.
import type { Design } from '../../lib/botones/model';
import * as store from '../../lib/botones/store';
import { base } from '../../lib/materials';

const MAX = 2;

export async function resume(box: HTMLElement, items: HTMLElement[]) {
  const mine = (await store.allDesigns().catch((): Design[] => [])).filter((d) => !d.template).sort((a, b) => b.updated - a.updated);
  if (!mine.length) return;

  // las piezas de un proyecto cuentan como una cosa
  const last = [...new Map([...mine].reverse().map((d) => [d.project?.id ?? d.id, d])).values()].sort((a, b) => b.updated - a.updated).slice(0, MAX);
  const rows = await Promise.all(last.map(async (d) => {
    const a = Object.assign(document.createElement('a'), { href: base(`botones/?abrir=${d.id}`) });
    const thumb = await store.getThumb(d.id).catch(() => undefined);
    const pic = document.createElement('span');
    pic.className = 'sigue-cara';
    if (thumb) pic.append(Object.assign(new Image(), { src: URL.createObjectURL(thumb), alt: '' }));
    a.append(pic, Object.assign(document.createElement('b'), { textContent: d.project?.name ?? d.name }));
    const li = document.createElement('li');
    li.append(a);
    return li;
  }));
  box.querySelector('ul')!.replaceChildren(...rows);
  box.hidden = false;

  const begun = new Set(mine.flatMap((d) => d.project?.from ?? []));
  for (const li of items) {
    const id = li.querySelector<HTMLElement>('[data-project]')?.dataset.project;
    if (id && begun.has(id)) li.querySelector('small')!.textContent += ', ya empezado';
  }
}
