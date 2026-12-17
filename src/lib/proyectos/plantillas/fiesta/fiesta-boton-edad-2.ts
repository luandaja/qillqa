import { boton, caja, linea, pon, text, type Layer } from '../_taller/_b';
import { velitas } from '../_taller/_cumple-velitas';
import { torta } from '../_taller/_cumple-torta';
// el número es texto y está parado en la torta; las velitas van a los lados, así que sirve cualquier edad
const C = { azul: '#1c4b9e', rosa: '#f0709c', amarillo: '#f9c62f', llama: '#f5821f', luz: '#ffe88f', crema: '#fff3d6', manjar: '#a8541f', brillo: '#c97434', mora: '#c2185b' };
export default { order: 1, id: 'fiesta-boton-edad-2', name: 'Mi número (torta)', style: 'Retro', occasion: 'Cumpleaños',
  make: (s: any) => boton(s, C.azul, () => { const v = velitas([[-23.2, 7.4, 9.4, -0.5], [-19.4, 9.2, 15.6, 0.5], [19.4, 9.2, 15.6, -0.5], [23.2, 7.4, 9.4, 0.5]], 2.2), g = torta({ y: 8.6, rx: 25.4, ry: 4.6, alto: 8.4, fino: 0.5 });
    return [ pon('Bizcocho', C.crema, caja(-25.2, 8.6, 50.4, 40)), pon('Manjar', C.manjar, g.manjar), pon('Manjar, brillo', C.brillo, g.brillo),
      pon('Velitas', C.amarillo, v.palo), pon('Velitas, rayas', C.crema, v.rayas), linea('Mechas', '#23150f', 0.5, v.mecha), pon('Llamas', C.llama, v.llama), pon('Llamas, centro', C.luz, v.centro),
      text('7', { name: 'Número', font: 'Shrikhand', size: 43, color: C.rosa, outline: 1, outlineColor: C.crema, x: -0.5, y: 1.2, maxW: 31 }),
      text('Piero', { name: 'Nombre', font: 'Shrikhand', size: 8, color: C.mora, y: 21.6, maxW: 30 }) ] as Layer[]; }) };
