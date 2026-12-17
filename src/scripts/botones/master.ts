// «En todas / Solo esta»: dice si la capa elegida es del máster del proyecto o de esta pieza, y la pasa de un lado al otro.
import { matchLook, pieceLabel, scopeOf, setScope, type Scope } from '../../lib/proyectos/maestro';
import type { Design, Layer } from '../../lib/botones/model';
import { areaOf } from '../../lib/productos/superficies';
import { S, commit, crew, ensureFonts, layer, on, toast, undo } from './state';

const box = document.querySelector<HTMLElement>('[data-scope]')!;
const note = box.querySelector<HTMLElement>('[data-scope-note]')!;
const match = box.querySelector<HTMLButtonElement>('[data-scope-match]')!;
const radios = [...box.querySelectorAll<HTMLInputElement>('input')];

const mates = () => crew().filter((d) => d !== S.d);
/** Las piezas que tienen esta capa, contando la abierta. */
const reach = (l: Layer) => 1 + (l.link ? mates().filter((d) => d.layers.some((x) => x.link === l.link)).length : 0);
export const inProject = () => crew().length > 1;
/** Cómo llamar a esta pieza: «Diego», «Imán izquierdo». */
export const here = () => pieceLabel(S.d);

function sync() {
  const l = layer();
  box.hidden = !l || !inProject();
  if (!l || box.hidden) return;
  const scope = scopeOf(l), n = reach(l);
  radios.forEach((r) => (r.checked = r.value === scope));
  note.textContent = scope === 'master' ? `Es del máster: lo que cambies se ve en ${n === 2 ? 'las dos piezas' : `${n} piezas`}.`
    : n > 1 ? 'Cada pieza tiene lo suyo aquí.' : `Está solo en «${here()}».`;
  match.hidden = scope === 'master' || n < 2 || l.type === 'shape';
  match.textContent = l.type === 'image' ? 'Mismo recorte y efecto en todas' : 'Misma letra y color en todas';
}
on(['select', 'change', 'open'], sync);

radios.forEach((r) => r.addEventListener('change', () => {
  const l = layer();
  if (!l || !r.checked) return;
  setScope(l, r.value as Scope);
  commit();
  toast(r.value === 'master' ? 'Ahora es igual en todas las piezas.' : 'Ahora cada pieza tiene la suya.', undo);
}));
match.addEventListener('click', () => {
  const l = layer();
  if (!l) return;
  matchLook(S.d, l, mates());
  commit();
  void ensureFonts(crew());
  toast('Todas las piezas tomaron este estilo; cada una conserva lo suyo.', undo);
});

/** Una capa nueva (o las de un dibujo) entra al máster; el aviso deja dejarla solo aquí. `commit` es de quien la agrega. */
export function tellAdded(...added: Layer[]) {
  const list = added.filter((l) => scopeOf(l) === 'master'), n = Math.max(0, ...list.map(reach));
  if (n < 2) { list.forEach((l) => delete l.link); return; }
  toast(`Se agregó en ${n} piezas.`, () => {
    const now = S.d.layers.filter((x) => list.some((l) => l.id === x.id)), links = new Set(now.map((x) => x.link));
    if (!now.length) return;
    for (const d of mates()) d.layers = d.layers.filter((x) => !x.link || !links.has(x.link));
    now.forEach((x) => delete x.link);
    commit();
  }, 'Solo en esta');
}

/* ---------- color del producto ---------- */

// El polo de cada uno puede ser de otro color: cambia solo el de esta pieza y el aviso ofrece llevarlo a las demás.
const productOf = (d: Design) => areaOf(d.shape)?.product.id;
let seen = { id: '', base: undefined as string | undefined };
on('open', () => (seen = { id: S.d.id, base: S.d.base }));
on('change', () => {
  const { id, base } = S.d, before = seen;
  seen = { id, base };
  if (before.id !== id || before.base === base || !base) return;
  const others = mates().filter((d) => productOf(d) === productOf(S.d) && d.base !== base);
  if (!others.length) return;
  toast(`Color cambiado solo en «${here()}».`, () => { others.forEach((d) => (d.base = base)); commit(); }, 'En todas');
});
