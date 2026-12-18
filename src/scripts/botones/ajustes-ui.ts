// Los controles de una plantilla que se configura: los que se eligen mirando van con la miniatura de cómo queda; los demás, por su nombre.
// Salen de la lista de la plantilla: una opción nueva aparece sola. Los usan el panel de la pieza y la ficha de «Agregar».
import type { Design } from '../../lib/botones/model';
import type { Ajuste, Valores } from '../../lib/proyectos';
import { paint } from './caras';
import { esc } from './state';

/** Arma los controles en `box`. `name` separa los de una ficha de los de otra. */
export function controles(box: HTMLElement, lista: readonly Ajuste[], v: Valores, name: string) {
  box.replaceChildren(...lista.map(({ id, label, opciones, cara }) => {
    const set = document.createElement('fieldset');
    set.className = cara ? `moldes${opciones.length === 4 || opciones.length === 8 ? ' cuatro' : ''}` : `con-foto${opciones.length === 2 ? ' dos' : ''}`;
    set.dataset.ajuste = id;
    set.innerHTML = `<legend>${esc(label)}</legend><div>${opciones.map((o, i) => `${o.tipo && o.tipo !== opciones[i - 1]?.tipo ? `<p>${esc(o.tipo)}</p>` : ''}<label><input type="radio" name="${name}-${id}" value="${o.id}"${o.id === v[id] ? ' checked' : ''} />${cara ? `<span class="molde-cara" data-mold="${o.id}"></span>` : ''}${esc(o.label)}</label>`).join('')}</div>`;
    return set;
  }));
  mostrar(box, lista, v);
}
/** Esconde lo que no va con lo elegido: un puente no lleva túnel. */
export function mostrar(box: HTMLElement, lista: readonly Ajuste[], v: Valores) {
  for (const a of lista) if (a.si) box.querySelector<HTMLElement>(`[data-ajuste="${a.id}"]`)!.hidden = !a.si(v);
}
/** Pinta cómo queda cada opción que se elige mirando. */
export function pintarControles(box: HTMLElement, lista: readonly Ajuste[], como: (cambio: Valores) => Design) {
  for (const a of lista) if (a.cara) paint(box.querySelector<HTMLElement>(`[data-ajuste="${a.id}"]`)!, a.opciones.map((o) => ({ id: o.id, make: () => como({ [a.id]: o.id }) })));
}
/** Qué opción se tocó: `{ clima: 'lluvia' }`. */
export const tocado = (el: HTMLInputElement, name: string): Valores => ({ [el.name.slice(name.length + 1)]: el.value });
