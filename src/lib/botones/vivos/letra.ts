// El dato vivo «letra»: una palabra escrita por la persona que se borda, se teje o se tuerce sola.
import type { Design, Layer, ShapeLayer, TextLayer } from '../model';
import { estiloDe } from './letras';
import type { Tipo } from './registro';
import type { VivoLetra } from './tipos';

const CLAVE = /^[\w-]{1,40}$/, LARGO = 60;
/** Una palabra que no deja nada que dibujar no puede quedar sin trazo. */
const NADA = 'M0 0';
const r4 = (v: number) => Math.round(v * 1e4) / 1e4;

export const LETRA: Tipo<VivoLetra> = {
  firma: (_l, v) => [v.estilo, v.parte, v.caja.join('x'), v.aire ?? '', v.text].join('|'),
  dibujar(l, v) {
    const t = estiloDe(v.estilo)?.dibuja(v.text.normalize('NFC').replace(/\s+/g, ' ').trim().slice(0, estiloDe(v.estilo)!.max), v.parte, v.caja, v.aire);
    if (!t) return;
    l.drawing = { d: t.d || NADA, box: t.box, ...(t.holes ? { holes: true } : {}) };
    // el hilo es parte de la letra: se achica con ella y vuelve a su grueso con una palabra corta
    const k = r4(t.k), was = v.k ?? 1;
    if (k !== was) l.stroke = r4((l.stroke * k) / was);
    if (k === 1) delete v.k; else v.k = k;
  },
  valores: (v) => ({ [v.clave]: v.text }),
  clave: (v) => v.clave,
  avisos(_l, v) {
    const e = estiloDe(v.estilo);
    if (!e || !v.primera) return [];
    const faltan = [...new Set([...v.text.normalize('NFC')].filter((c) => !/\s/.test(c) && !e.sabe(c)))];
    return faltan.length ? [{ que: 'letra', text: `${v.rotulo}: esta letra no tiene ${faltan.map((c) => `«${c}»`).join(', ')}, así que no sale.` }] : [];
  },
  limpiar(x, { num, str }) {
    const e = estiloDe(str(x.estilo, 40)), c = Array.isArray(x.caja) ? x.caja.map((v) => num(v, 1, 2000)) : [], aire = num(x.aire, 0, 0.4), k = num(x.k, 0.01, 1);
    if (!e || !CLAVE.test(str(x.clave, 41)) || !e.partes.includes(str(x.parte, 40)) || c.length !== 2 || !c[0] || !c[1]) return;
    return {
      tipo: 'letra', clave: str(x.clave, 40), estilo: str(x.estilo, 40), parte: str(x.parte, 40), text: str(x.text, LARGO), rotulo: str(x.rotulo, 40) || 'Letra', caja: [c[0], c[1]],
      ...(aire !== undefined ? { aire } : {}), ...(k !== undefined && k < 1 ? { k } : {}), ...(x.primera === true ? { primera: true } : {}),
    };
  },
};

/* ---------- lo que la persona puede escribir ---------- */

export type CapaLetra = ShapeLayer & { vivo: VivoLetra };
export const esLetra = (l: Layer | undefined): l is CapaLetra => l?.type === 'shape' && l.vivo?.tipo === 'letra';
export const maxDe = (v: VivoLetra) => estiloDe(v.estilo)?.max ?? LARGO;
/** Cambia la palabra en todas las capas que salen de ella. Se redibujan al confirmar (`refrescar`). */
export const escribir = (layers: readonly Layer[], clave: string, text: string) => { for (const l of layers) if (esLetra(l) && l.vivo.clave === clave) l.vivo.text = text; };

/** Un texto de la pieza, sea de letra normal o dibujada. */
export interface Escrito { /** La capa, o la primera de las que salen de la palabra. */ capa: TextLayer | CapaLetra; rotulo: string; text: string; max?: number }
/** Todo lo que se puede escribir en el diseño, en el orden de sus capas; una palabra en varias capas cuenta una vez. */
export function escritos(d: Pick<Design, 'layers'>): Escrito[] {
  const vistas = new Set<string>();
  return d.layers.flatMap((l): Escrito[] => {
    if (l.hidden) return [];
    if (l.type === 'text') return [{ capa: l, rotulo: l.name, text: l.text }];
    if (!esLetra(l) || vistas.has(l.vivo.clave)) return [];
    vistas.add(l.vivo.clave);
    return [{ capa: l, rotulo: l.vivo.rotulo, text: l.vivo.text, max: maxDe(l.vivo) }];
  });
}
/** Escribe en una de ellas. */
export const ponEscrito = (d: Pick<Design, 'layers'>, capa: Escrito['capa'], text: string) => { if (capa.type === 'text') capa.text = text; else escribir(d.layers, capa.vivo.clave, text); };
