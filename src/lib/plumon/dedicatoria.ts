// Una dedicatoria escrita a plumón dentro de una tarjeta: el texto (dibujar), el contorno (cortar) y el doblez (marcar).
// Cartas, de la otra rama, la usaría como su capa «para dibujar»: ver docs/v2/dibujo-con-plumon.md, «Con cartas».
import { escribirEn, type Escrito } from './fuente';
import { FUENTES, type IdFuente } from './letras';
import type { Capa, IdPlumon, Trazo } from './tipos';

export interface Tarjeta {
  /** Abierta, en mm. */
  ancho: number;
  alto: number;
  /** Dónde se dobla: a la mitad del ancho (vertical) o del alto (horizontal). Sin doblez, una postal. */
  doblez?: 'vertical' | 'horizontal';
  /** Radio de las esquinas del corte, en mm. */
  esquinas?: number;
}

export interface Dedicatoria {
  texto: string;
  /** Si va firmada, la firma sale abajo a la derecha. */
  firma?: string;
  fuente?: IdFuente;
  /** Alto de una mayúscula, en mm. 6 se lee cómodo con el plumón de 0,4. */
  alto?: number;
  plumon?: IdPlumon;
  /** Margen dentro de la cara donde se escribe, en mm. */
  margen?: number;
}

export interface Armado { capas: Capa[]; medida: [number, number]; escrito: Escrito; cara: [number, number, number, number] }

/** El rectángulo de corte con esquinas redondeadas, cerrado. */
export function rectangulo(x: number, y: number, w: number, h: number, r = 0): Trazo {
  if (!r) return [[x, y], [x + w, y], [x + w, y + h], [x, y + h], [x, y]];
  const out: Trazo = [], esquina = (cx: number, cy: number, a0: number) => {
    for (let i = 0; i <= 6; i++) { const a = ((a0 + i * 15) * Math.PI) / 180; out.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]); }
  };
  esquina(x + w - r, y + r, -90); esquina(x + w - r, y + h - r, 0); esquina(x + r, y + h - r, 90); esquina(x + r, y + r, 180);
  out.push(out[0]);
  return out;
}

/**
 * Arma la tarjeta: la dedicatoria va en la cara de adentro que se lee al abrir (la derecha si dobla en vertical,
 * la de abajo si dobla en horizontal), centrada, y se achica si no cabe.
 */
export function armarDedicatoria(t: Tarjeta, d: Dedicatoria): Armado {
  const f = FUENTES[d.fuente ?? 'hershey-script'], margen = d.margen ?? 10;
  const cara: [number, number, number, number] =
    t.doblez === 'vertical' ? [t.ancho / 2, 0, t.ancho / 2, t.alto]
      : t.doblez === 'horizontal' ? [0, t.alto / 2, t.ancho, t.alto / 2] : [0, 0, t.ancho, t.alto];
  const [cx, cy, cw, ch] = cara, util = [cw - 2 * margen, ch - 2 * margen];
  // primero se achica sin partir los renglones que escribiste; si ni así cabe, las palabras pasan al siguiente
  const firma = d.firma ? `\n\n${d.firma}` : '', minimo = 3.4;
  let alto = d.alto ?? 6, e: Escrito, partir = false;
  for (;;) {
    e = escribirEn(d.texto + firma, f, [cx + cw / 2, cy + ch / 2], { alto, ancho: partir ? util[0] : undefined, alinear: 'centro', ancla: 'centro', interlineado: 0.95 });
    if (e.ancho <= util[0] && e.alto <= util[1]) break;
    if (alto * 0.92 >= minimo) alto *= 0.92;
    else if (!partir) partir = true;
    else if (alto > 2.5) alto *= 0.92;
    else break;
  }
  if (d.firma) {
    // la firma, a la derecha y debajo del texto
    const sola = escribirEn(d.firma, f, [cx + cw - margen, cy + ch - margen], { alto: alto * 0.9, alinear: 'derecha', ancla: 'base' });
    const cuerpo = escribirEn(d.texto, f, [cx + cw / 2, cy + ch / 2 - alto], { alto, ancho: partir ? util[0] : undefined, alinear: 'centro', ancla: 'centro', interlineado: 0.95 });
    e = { ...cuerpo, trazos: [...cuerpo.trazos, ...sola.trazos], faltan: [...new Set([...cuerpo.faltan, ...sola.faltan])] };
  }
  const doblez: Trazo[] = t.doblez === 'vertical' ? [[[t.ancho / 2, 0], [t.ancho / 2, t.alto]]]
    : t.doblez === 'horizontal' ? [[[0, t.alto / 2], [t.ancho, t.alto / 2]]] : [];
  const capas: Capa[] = [
    // nombres como en las cartas (`<pieza>-<operación>`, ver docs/v2/dibujo-con-plumon.md, «Con cartas»)
    { nombre: 'tarjeta-dibujar', operacion: 'dibujar', plumon: d.plumon ?? 'fino-04', trazos: e.trazos },
    { nombre: 'tarjeta-marcar', operacion: 'marcar', trazos: doblez },
    { nombre: 'tarjeta-cortar', operacion: 'cortar', trazos: [rectangulo(0, 0, t.ancho, t.alto, t.esquinas ?? 0)] },
  ];
  return { capas, medida: [t.ancho, t.alto], escrito: e, cara };
}


/**
 * Solo la dedicatoria, en mm desde la esquina de arriba a la izquierda de una cara de `ancho` × `alto`: lo que una
 * carta necesita para su capa «para dibujar» (`dibujoDe` en las cartas: `trazos.map((t) => dDe(t))`).
 */
export function dedicatoriaEnCara(ancho: number, alto: number, d: Dedicatoria): Trazo[] {
  return armarDedicatoria({ ancho, alto }, d).capas[0].trazos;
}
