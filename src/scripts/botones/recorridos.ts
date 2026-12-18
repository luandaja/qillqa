// Las seis direcciones por donde puede ir una carretera, para elegirlas por su trazo.
import { VIAS, trazo, type Via } from '../../lib/proyectos/vias';
import { esc } from './state';

/** Las que el dibujo no admite (un puente no dobla) quedan apagadas. */
export function ways(box: HTMLElement, name: string, can: readonly Via[], on: Via) {
  box.querySelector('div')!.replaceChildren(...(Object.keys(VIAS) as Via[]).map((via) => {
    const l = document.createElement('label'), d = trazo(via);
    l.innerHTML = `<input type="radio" name="${name}" value="${via}"${via === on ? ' checked' : ''}${can.includes(via) ? '' : ' disabled'} /><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/><path d="${d}"/></svg>${esc(VIAS[via].label)}`;
    return l;
  }));
}
