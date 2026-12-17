// Los colores de un dibujo hecho de varias capas (un recurso, un grupo de figuras): una muestra por color, y tocarla lo cambia en
// todas las capas que lo usan. Va en la columna del inspector, que con varias capas elegidas no tiene controles de color.
import { isHex, norm } from '../../lib/botones/color';
import type { ShapeLayer } from '../../lib/botones/model';
import { esLetra } from '../../lib/botones/vivos';
import { pinPalette } from './paleta';
import { pickedIsGroup } from './ops';
import { S, commit, esc, on, picked } from './state';

const box = document.querySelector<HTMLElement>('[data-group-colors]')!;
const row = box.querySelector<HTMLElement>('[data-group-swatches]')!;
const hint = box.querySelector<HTMLElement>('[data-group-hint]')!;

type Key = 'fill' | 'strokeColor';
interface Ink { color: string; names: string[]; uses: [id: string, key: Key][] }

function inks(): Ink[] {
  const found = new Map<string, Ink>();
  for (const l of S.many.length ? picked() : []) {
    if (l.type !== 'shape') continue;
    const keys: Key[] = [...(l.filled && l.surface?.kind !== 'photo' ? ['fill' as const] : []), ...(l.stroke > 0 ? ['strokeColor' as const] : [])];
    for (const key of keys) {
      if (!isHex(l[key])) continue;
      const color = norm(l[key]), ink = found.get(color) ?? found.set(color, { color, names: [], uses: [] }).get(color)!;
      if (!ink.names.includes(l.name)) ink.names.push(l.name);
      ink.uses.push([l.id, key]);
    }
  }
  return [...found.values()];
}

/** El selector del sistema está abierto sobre una muestra: rehacerlas lo cerraría. */
let busy = false;
function sync() {
  if (busy) return;
  const list = inks();
  box.hidden = !list.length;
  // en una palabra que se dibuja sola, el doble toque la escribe
  hint.hidden = !pickedIsGroup() || picked().every(esLetra);
  row.replaceChildren(...list.map((ink, i) => {
    const what = esc(ink.names.slice(0, 3).join(', ')), label = document.createElement('label');
    label.className = 'muestra grande';
    label.title = ink.names.slice(0, 3).join(', ');
    label.innerHTML = `<input type="color" value="${ink.color}" aria-label="Color de ${what}" />`;
    const input = label.firstElementChild as HTMLInputElement;
    input.addEventListener('input', () => {
      busy = true;
      pinPalette();
      for (const [id, key] of ink.uses) {
        const l = S.d.layers.find((x) => x.id === id) as ShapeLayer | undefined;
        if (l) l[key] = input.value;
      }
      commit(`grupo-color:${i}`);
      busy = false;
    });
    // al cerrar el selector: si quedaron dos iguales, se juntan
    input.addEventListener('change', sync);
    return label;
  }));
}
on(['select', 'change', 'open'], sync);
