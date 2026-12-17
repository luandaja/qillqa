// Lo que comparten las cartas que eran páginas fijas: cada grupo de su SVG vuelve como capas de dibujo, en su lugar.
import { drawing } from '../../../botones/templates/kit';
import type { ShapeLayer } from '../../../botones/model';
import type { Dibujo } from './_dibujos';

/** Un trazo de capa no pasa de esto, para que el enlace de compartir siga siendo corto (lo revisan las pruebas). */
const MAX = 7500;

/** Junta islas enteras en tramos de hasta `MAX` letras (una isla sola puede pasarse). */
function tramos(islas: string[]): string[] {
  const out: string[] = [];
  for (const lazo of islas) {
    if (out.length && out[out.length - 1].length + lazo.length <= MAX) out[out.length - 1] += lazo;
    else out.push(lazo);
  }
  return out;
}

/**
 * Las capas de un grupo del SVG original, con el nombre que tenía en su página. Si el dibujo es grande sale en varias
 * capas agrupadas (misma caja y mismo grupo): se eligen, se mueven y se escalan juntas, como una sola.
 */
export function capa(name: string, color: string, { x, y, box, d }: Dibujo): ShapeLayer[] {
  const partes = tramos(d), group = partes.length > 1 ? `carta-${name.toLowerCase().replace(/[^a-z]+/g, '-')}` : undefined;
  return partes.map((p, i) => drawing(p, box, { name: partes.length > 1 ? `${name} ${i + 1}` : name, fill: color, x, y, holes: true, ...(group ? { group } : {}) }));
}
