// POC de estilo: flat de motion graphics. Formas geométricas limpias (círculos, píldoras, rectángulos redondeados), sin contorno
// ni textura; el volumen sale de un solo tono más oscuro en el lado de la sombra. Detrás, un círculo grande y unas formas sueltas
// (anillos, cruces, puntos, una onda) como si la pieza estuviera en movimiento.
import type { Layer } from '../../../botones/model';
import { bg, text, type Made } from '../../../botones/templates/kit';
import { n, type Pt } from '../lugares/_dibujo';
import { lienzo, pincelada, type Lienzo } from '../lugares/_retablo';
import { punto } from '../cusco/_corpus';

export { punto };
/** Píldora de a hasta b, de ancho w, con las puntas redondas. */
export const pildora = ([ax, ay]: Pt, [bx, by]: Pt, w: number) => pincelada([[ax, ay, w], [bx, by, w]]);
/** Rectángulo redondeado centrado en (x, y). */
export const caja = (x: number, y: number, w: number, h: number, r: number) => {
  const x0 = x - w / 2, y0 = y - h / 2;
  return `M${n(x0 + r)} ${n(y0)}H${n(x0 + w - r)}A${r} ${r} 0 0 1 ${n(x0 + w)} ${n(y0 + r)}V${n(y0 + h - r)}A${r} ${r} 0 0 1 ${n(x0 + w - r)} ${n(y0 + h)}H${n(x0 + r)}A${r} ${r} 0 0 1 ${n(x0)} ${n(y0 + h - r)}V${n(y0 + r)}A${r} ${r} 0 0 1 ${n(x0 + r)} ${n(y0)}Z`;
};
/** Polígono de esquinas vivas. */
export const pol = (...p: Pt[]) => `M${p.map(([x, y]) => `${n(x)} ${n(y)}`).join('L')}Z`;

export const piezaPlano = (o: { fondo: string; circulo: string; acentos: [string, string, string]; figura: (l: Lienzo) => void; nombre: string; que: string; banda: string; letra: string }): Made => {
  const l = lienzo();
  l.pinta('Círculo', o.circulo, punto(0, -6, 15.5));
  // formas sueltas alrededor: un anillo, una cruz, puntos y una onda, en los tres acentos
  l.raya('Anillo', o.acentos[0], 0.9, punto(-19.5, -16, 2.6), punto(20.5, 8, 1.6));
  l.pinta('Cruces', o.acentos[1], ...[[19.5, -18], [-21, 6]].map(([x, y]) => pol([x - 0.45, y - 1.8], [x + 0.45, y - 1.8], [x + 0.45, y - 0.45], [x + 1.8, y - 0.45], [x + 1.8, y + 0.45], [x + 0.45, y + 0.45], [x + 0.45, y + 1.8], [x - 0.45, y + 1.8], [x - 0.45, y + 0.45], [x - 1.8, y + 0.45], [x - 1.8, y - 0.45], [x - 0.45, y - 0.45])));
  l.pinta('Puntos', o.acentos[2], punto(-14, -22, 0.9), punto(15, -11, 0.7), punto(-17.5, -4, 0.6), punto(22, -5, 0.9));
  l.raya('Onda', o.acentos[2], 0.7, 'M12.5 -22.5q1 -1.2 2 0t2 0t2 0t2 0');
  o.figura(l);
  // la unión: medio círculo de color con su punto, partido por el borde
  for (const x of [-25, 25]) { l.pinta('Unión', o.acentos[1], punto(x, -4, 3.4)); l.pinta('Unión, centro', o.fondo, punto(x, -4, 1.3)); }
  l.pinta('Banda', o.banda, 'M-29 15.2H29V29H-29Z');
  l.pinta('Banda, filo', o.acentos[1], 'M-29 15.2H29V16.1H-29Z');
  const layers: Layer[] = [
    ...l.capas(),
    text(o.nombre, { name: 'Danza', font: 'Archivo Black', size: 4.8, color: o.letra, y: 19.8, maxW: 42 }),
    text(o.que, { name: 'Qué es', font: 'Bricolage Grotesque Variable', weight: 700, size: 2, color: o.acentos[1], y: 23.3, maxW: 40, spacing: 0.08 }),
  ];
  return { bg: bg({ a: o.fondo }), layers };
};
