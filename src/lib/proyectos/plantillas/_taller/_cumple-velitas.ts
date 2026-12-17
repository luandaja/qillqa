// Velitas de torta: palito derecho con su raya en espiral, mecha y llama. Van a los lados del número, que es texto y puede ser cualquiera.
import { caja, cada, n, redonda } from './_b';
import { llama } from './_cumple-velas';
/** [x, pie, alto, inclinación de la llama] */
export type Velita = readonly [x: number, pie: number, alto: number, g?: number];
/** `a` = ancho del palito. Con `calado`, las rayas son huecos del palito (una tinta) y la mecha no lo toca. */
export const velitas = (vs: readonly Velita[], a: number, calado = 0) => {
  const paso = a * 1.5, t = a * 0.42, rayas = vs.map(([x, pie, h]) => cada(Math.floor((h - a * 0.7) / paso), (i) => { const y = pie - a * 0.45 - i * paso; return `M${n(x - a / 2)} ${n(y)}L${n(x + a / 2)} ${n(y - a * 0.5)}V${n(y - a * 0.5 - t)}L${n(x - a / 2)} ${n(y - t)}Z`; }).join('')).join('');
  return {
    palo: vs.map(([x, pie, h]) => calado ? redonda(x - a / 2, pie - h, a, h, n2(a * 0.16)) : caja(x - a / 2, pie - h, a, h)).join('') + (calado ? rayas : ''), rayas,
    mecha: vs.map(([x, pie, h, g = 0.4]) => `M${n(x)} ${n(pie - h - calado)}L${n(x + g * a * 0.16)} ${n(pie - h - a * 0.8 - calado)}`).join(''),
    llama: vs.map(([x, pie, h, g = 0.4]) => llama(x + g * a * 0.16, pie - h - a * 0.45 - calado, a * 2.7, g)).join(''), centro: vs.map(([x, pie, h, g = 0.4]) => llama(x + g * a * 0.16, pie - h - a * 0.62 - calado, a * 1.4, g)).join(''),
  };
};
const n2 = (v: number) => Math.round(v * 100) / 100;
