// La carta en el editor: sus opciones en el inspector, la otra cara (frente/interior) y el SVG por capas para Design Space.
import { newDesign, newText, uid, type Design } from '../../lib/botones/model';
import { ARMADOS, DOBLECES, armar, opcionesDe, type CartaOpts } from '../../lib/cartas/armado';
import { carasDe, coloresDe, esCarta, opcionesDeCaras, otraCara, piezasDe, seCala, type Caras } from '../../lib/cartas/carta';
import { guiaCarta } from '../../lib/cartas/guia';
import { cartaSvg } from '../../lib/cartas/svg';
import { separate } from '../../lib/corte/tintas';
import { cutScale } from '../../lib/calibracion/ajuste';
import { calibration } from '../../lib/calibracion/guardado';
import { areaOf } from '../../lib/productos/superficies';
import { S, addPieces, commit, downloadBlob, esc, flatSources, mates, open, say } from './state';
import { fileName, ready } from './downloads';
import type { Group } from './inspector';

const canvas = (width: number, height: number) => Object.assign(document.createElement('canvas'), { width, height });
const trazar = (d: Design) => separate(d, canvas, flatSources).flatMap((i) => i.paths);
export const caras = (d = S.d): Caras => carasDe(d, mates(d));

/** Cambia una opción en todas las caras de la carta: valen para la carta entera. */
function poner(patch: Partial<CartaOpts>) {
  const c = caras(), now = opcionesDeCaras(c);
  for (const d of [c.frente, c.interior]) if (d) d.carta = { ...now, ...patch };
  commit();
}

/** Grupo «Carta» del inspector: cómo se arma, cómo se dobla, el sobre y la otra cara. En vinil (la tapa de adviento) no hay armado. */
export function cartaGroup(): Group | undefined {
  const area = areaOf(S.d.shape);
  if (area?.product.id !== 'carta' || !seCala(S.d)) return;
  const o = () => opcionesDeCaras(caras()), c = caras(), otra = area.zoneId === 'frente' ? c.interior : c.frente;
  const ir: [string, string] = otra ? ['carta-ir', area.zoneId === 'frente' ? 'Ir al interior' : 'Ir al frente'] : ['carta-otra', area.zoneId === 'frente' ? 'Agregar el interior' : 'Agregar el frente'];
  return {
    title: 'Carta',
    fields: [
      { t: 'choice', look: 'chips', k: 'carta-armado', label: 'Cómo se arma, sin goma', options: Object.entries(ARMADOS).map(([k, v]) => [k, v.label]), get: () => o().armado, put: (_d, v) => poner({ armado: v }) },
      { t: 'propio', html: () => '<p class="carta-pista"></p>', sync: (el) => (el.querySelector('p')!.textContent = ARMADOS[o().armado].hint) },
      { t: 'toggle', k: 'carta-hecha', label: `Uso la tarjeta ya hecha (${area.size.cricut ?? ''})`, when: () => Boolean(area.size.cricut) && o().armado === 'inserto', get: () => o().hecha, put: (_d, v) => poner({ hecha: v }) },
      { t: 'choice', look: 'segment', k: 'carta-doblez', label: 'Doblez', options: Object.entries(DOBLECES), when: () => o().armado !== 'plana' && !o().hecha, get: () => o().doblez, put: (_d, v) => poner({ doblez: v }) },
      { t: 'toggle', k: 'carta-sobre', label: 'Con sobre (se cierra con lengüeta)', when: () => !o().hecha, get: () => o().sobre, put: (_d, v) => poner({ sobre: v }) },
      { t: 'actions', items: [ir] },
    ],
  };
}

/** La otra cara: la abre, o la crea en el mismo proyecto (el interior trae una dedicatoria para cambiar). */
export function otra(act: string) {
  const c = caras(), area = areaOf(S.d.shape)!, ya = area.zoneId === 'frente' ? c.interior : c.frente;
  if (act === 'carta-ir' && ya) return open(ya.id);
  const to = otraCara(S.d);
  if (!to) return;
  S.d.project ??= { id: uid(), name: S.d.name, at: 0 };
  const d = newDesign(to), interior = areaOf(to)!.zoneId === 'interior';
  d.name = interior ? 'Interior' : 'Frente';
  d.project = { id: S.d.project.id, name: S.d.project.name, at: S.d.project.at + (interior ? 1 : -1) };
  d.carta = opcionesDe(S.d.carta);
  if (interior) {
    // el interior es el inserto: su color es el que se ve por el calado
    d.base = '#f3d23b';
    d.layers = [{ ...newText('Querida Ximena:\n¡feliz cumpleaños!\nPiero'), name: 'Dedicatoria', font: 'plumon:hershey-script', weight: 400, size: 9, color: '#18211d', maxW: areaOf(to)!.zone.w - 24 }];
  }
  commit();
  addPieces([d]);
  say(interior ? 'Interior agregado: lo que escribas aquí lo dibuja el plumón.' : 'Frente agregado: lo que dibujes aquí se cala.');
}
document.addEventListener('qillqa:carta', (e) => otra((e as CustomEvent<string>).detail));

/** El SVG de la carta abierta (las dos caras juntas). */
export async function svgCarta() {
  const c = caras(), list = [c.frente, c.interior].filter((x): x is Design => Boolean(x));
  await ready(list);
  return cartaSvg(piezasDe(c, trazar), { title: (c.frente ?? S.d).project?.name ?? S.d.name, colores: coloresDe(c), scale: cutScale(calibration().cut) });
}
export async function bajarCarta() {
  downloadBlob(new Blob([await svgCarta()], { type: 'image/svg+xml' }), `${fileName(S.d.project?.name ?? S.d.name)}-carta.svg`);
}

/** Lo de la carta en el diálogo «Cortar»: datos, pasos y una vista de las piezas. */
export function dibujarEnCortar(dlg: HTMLElement) {
  const c = caras(), area = areaOf(S.d.shape)!, $ = <T extends Element = HTMLElement>(s: string) => dlg.querySelector<T>(s)!;
  const guide = guiaCarta(area.size, opcionesDeCaras(c), { dibujo: Boolean(c.interior?.layers.length) }, armar({ w: area.zone.w, h: area.zone.h, opts: opcionesDeCaras(c) }));
  $('[data-make-title]').textContent = `Carta ${area.size.label}`;
  $('[data-make-facts]').innerHTML = guide.facts.map(([k, v]) => `<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join('');
  $('[data-make-steps]').innerHTML = guide.steps.map((s) => `<li>${esc(s)}</li>`).join('');
  const vista = $('[data-make-carta]');
  vista.hidden = false;
  vista.innerHTML = '<p class="nota">Armando las piezas…</p>';
  void svgCarta().then((svg) => {
    vista.innerHTML = `${svg.replace(/ width="[^"]*mm" height="[^"]*mm"/, ' role="img" aria-label="Piezas de la carta"')}<p class="nota">La tarjeta se ve por dentro, como va en el tapete: el frente queda a la izquierda y al revés. Negro: se corta. Azul: se marca para doblar. Rojo: lo dibuja el plumón.</p>`;
  }).catch((err: unknown) => { console.error(err); vista.innerHTML = '<p class="nota">No se pudo armar la vista.</p>'; });
}
export { esCarta };
