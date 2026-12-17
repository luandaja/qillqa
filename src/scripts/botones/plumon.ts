// El plumón en el editor: el grupo «Cricut» del inspector (cortar o dibujar cada capa, y con qué plumón) y sus avisos.
// Las reglas son de `lib/plumon/capa` y `lib/plumon/revision`; aquí solo se muestran.
import type { Design, Layer } from '../../lib/botones/model';
import { OPS_CAPA, admiteDibujo, opDe, opDeSiempre, plumonDe, seDibuja, type OpCapa } from '../../lib/plumon/capa';
import { avisosPlumon } from '../../lib/plumon/revision';
import { esDePlumon } from '../../lib/plumon/texto';
import { PLUMONES } from '../../lib/plumon/tipos';
import { capOf } from '../../lib/productos/revision';
import { fitted } from '../../lib/botones/model';
import { S, esc, flatSources, layer } from './state';
import { operacionesDe } from '../../lib/plumon/diseno';
import { capasDeLamina, esLamina, hojaSeCorta, laminaSvg, vistaLamina } from '../../lib/plumon/lamina';
import { extent, shapeOf } from '../../lib/productos/superficies';
import { cartulinaDe as fondoDe } from '../../lib/plumon/capa';
import { unaTinta } from '../../lib/cartas/carta';
import { separate } from '../../lib/corte/tintas';
import { cutScale } from '../../lib/calibracion/ajuste';
import { calibration } from '../../lib/calibracion/guardado';
import { ready } from './downloads';
import type { Group } from './inspector';

const mm = (n: number) => String(n).replace('.', ',');

/** La letra de un trazo que va de entrada en lo que se dibuja: la cursiva en una carta, el rótulo en una lámina. */
export const letraParaPlumon = (d: Design) => (d.tech ?? '') === 'plumon' || d.shape.startsWith('lamina:') ? 'plumon:rotulo' : 'plumon:hershey-script';

/** Un texto nuevo en algo que se dibuja entra con letra de un trazo: con una de contorno el plumón haría letra hueca. */
export function paraDibujar(l: Layer) {
  if (l.type === 'text' && admiteDibujo(S.d) && opDeSiempre(S.d) === 'dibujar' && !esDePlumon(l.font)) Object.assign(l, { font: letraParaPlumon(S.d), weight: 400, outline: 0, shadow: 0 });
  // si todo lo que se dibuja va con un mismo plumón elegido, lo nuevo también: un solo plumón para toda la pieza
  const uno = plumonUnico(S.d);
  if (uno && admiteDibujo(S.d) && !l.plumon) l.plumon = uno;
}

/** Lo que dibuja el plumón en esta pieza. */
const dibujadas = (d: Design) => d.layers.filter((l) => seDibuja(d, l));
/** El plumón elegido a mano, si todo lo que se dibuja lleva ese mismo. */
function plumonUnico(d: Design) {
  const ids = new Set(dibujadas(d).map((l) => l.plumon));
  return ids.size === 1 ? [...ids][0] : undefined;
}

/**
 * Sin capa elegida, en lo que se dibuja: un solo plumón para toda la pieza (un plano se hace con uno). Cambiarlo aquí lo
 * cambia en todas las capas que dibuja; después cada capa puede llevar otro.
 */
export function plumonDisenoGroup(): Group | undefined {
  if (!admiteDibujo(S.d) || !dibujadas(S.d).length) return;
  const lamina = esLamina(S.d);
  return {
    title: 'Plumón',
    fields: [
      {
        t: 'choice', look: 'chips', k: 'plumon-todo', label: lamina ? 'Un solo plumón para toda la lámina' : 'Plumón de todo lo que se dibuja',
        options: Object.values(PLUMONES).map((p) => [p.id, p.nombre]), art: (v) => punta(v),
        get: () => { const ls = dibujadas(S.d), ids = new Set(ls.map((l) => plumonDe(S.d, l).id)); return ids.size === 1 ? [...ids][0] : ''; },
        put: (_d, v: string) => { for (const l of dibujadas(S.d)) l.plumon = v as Layer['plumon']; },
      },
      {
        t: 'propio', html: () => '<p class="carta-pista" data-plumon-todo></p>',
        sync: (el) => {
          const ls = dibujadas(S.d), ids = new Set(ls.map((l) => plumonDe(S.d, l).id));
          el.textContent = ids.size > 1
            ? `Ahora van ${ids.size} plumones distintos: elige uno para pasar todo a ese.`
            : `La Cricut por defecto dibuja con el Fine Point de 0,4 mm, negro; sobre cartulina oscura, el gel opaco blanco de 1,0 mm. Un solo plumón: no hay que cambiarlo a mitad de camino.`;
        },
      },
    ],
  };
}

/** Lo que se esconde del inspector mientras la capa la dibuja el plumón: el plumón no rellena, no hace sombra ni contorno. */
export function seMuestra(l: Layer, title: string): boolean {
  if (!seDibuja(S.d, l)) return true;
  return !['Contorno', 'Sombra', 'Relleno', 'Borde', 'Efectos', 'Recorte', 'Color', 'Colores de la ilustración', 'Relleno del cuerpo', 'Textura'].includes(title);
}
/** Cambia cuando el inspector tiene que rearmarse: otra operación, otra letra. */
export const plumonKey = (l?: Layer) => (l ? `${opDe(S.d, l)}|${admiteDibujo(S.d)}` : '');

const punta = (id: string) => { const p = PLUMONES[id as keyof typeof PLUMONES]; return `<span class="punta-plumon" style="--tinta:${p.tinta};--punta:${p.punta}"></span>`; };

/** El grupo «Cricut» de una capa: en la carta y en la lámina. */
export function plumonGroup(l = layer()): Group | undefined {
  if (!l || !admiteDibujo(S.d)) return;
  return {
    title: 'Cricut',
    fields: [
      {
        t: 'choice', look: 'segment', k: 'op', label: 'Qué hace la Cricut con esta capa', options: (Object.keys(OPS_CAPA) as OpCapa[]).map((k) => [k, OPS_CAPA[k].label]),
        get: (x) => opDe(S.d, x as Layer), put: (x, v: OpCapa) => { x.op = v; },
      },
      {
        t: 'choice', look: 'chips', k: 'plumon', label: 'Plumón', options: Object.values(PLUMONES).map((p) => [p.id, p.nombre]), art: (v) => punta(v),
        when: (x) => seDibuja(S.d, x as Layer), get: (x) => plumonDe(S.d, x as Layer).id, put: (x, v: string) => { x.plumon = v; },
      },
      {
        t: 'propio', html: () => '<div class="plumon-nota"><p class="carta-pista" data-plumon-punta></p><ul class="plumon-avisos" data-plumon-avisos></ul></div>',
        sync: (el) => {
          const x = layer();
          if (!x) return;
          const pen = plumonDe(S.d, x), dibuja = seDibuja(S.d, x);
          el.querySelector('[data-plumon-punta]')!.textContent = dibuja
            ? `En el lienzo se ve con el grosor real: punta de ${mm(pen.punta)} mm. En Design Space esta capa va en «Pen».`
            : 'Se corta por el borde de lo que se ve («Basic Cut»).';
          el.querySelector('[data-plumon-avisos]')!.innerHTML = avisosPlumon(S.d, x, (t) => capOf(fitted(t))).map((a) => `<li data-level="${a.level}">${esc(a.text)}</li>`).join('');
        },
      },
    ],
  };
}

/* ---------- la lámina en «Cortar» ---------- */

const lienzo = (width: number, height: number) => Object.assign(document.createElement('canvas'), { width, height });
/** El borde de lo que se ve, de una sola tinta (lo que se toca se suelda), en mm. */
const contorno = (d: Design) => separate(unaTinta(d), lienzo, flatSources).flatMap((i) => i.paths);

export async function svgLamina(d = S.d, conCorte = false) {
  await ready([d]);
  return laminaSvg(d, operacionesDe(d, contorno), { titulo: d.name, conCorte, escala: cutScale(calibration().cut) });
}

/** En el diálogo «Cortar» de una lámina: la casilla de cortar la hoja y una vista de lo que baja, sobre su cartulina. */
export function laminaEnCortar(dlg: HTMLElement) {
  const $ = <T extends Element = HTMLElement>(s: string) => dlg.querySelector<T>(s)!;
  const caja = $('[data-make-hoja]'), vista = $('[data-make-carta]');
  caja.hidden = !esLamina(S.d) || !hojaSeCorta(S.d);
  if (!esLamina(S.d)) return;
  vista.hidden = false;
  vista.innerHTML = '<p class="nota">Armando las capas…</p>';
  const d = S.d, conCorte = $<HTMLInputElement>('[data-make-hoja-corte]').checked;
  void ready([d]).then(() => {
    const capas = capasDeLamina(d, operacionesDe(d, contorno), { conCorte });
    vista.innerHTML = `${vistaLamina(capas, extent(shapeOf(d.shape)), fondoDe(d))}<p class="nota">Así lo deja la Cricut. En el SVG cada plumón es una capa («hoja-dibujar-…»): en Design Space va en «Pen» con ese plumón; lo punteado en rojo, en «Basic Cut». Después, «Attach».</p>`;
  }).catch((err: unknown) => { console.error(err); vista.innerHTML = '<p class="nota">No se pudo armar la vista.</p>'; });
}
