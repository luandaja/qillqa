// peru: Fechas peruanas: Día del Cusco / Inti Raymi, Fiestas Patrias, Carnaval, Pascua y Primavera.
import { bg, dims, shape, text, type Template } from '../kit';
import { sq } from './_comun';

const plantilla: Template = {
  order: 5,
  style: 'Consignas', occasion: 'Fiestas Patrias', id: 'peru-arriba-peru', name: 'Arriba Perú (franja)',
  make: (s) => {
    const { side } = dims(s);
    const rot = 45; // la franja de la camiseta: de arriba a la izquierda hacia abajo a la derecha
    const a = (rot * Math.PI) / 180;
    const W = sq(s) ? 32 : 33; // ancho de la franja
    const z = sq(s) ? 11 : 12;
    const off = 0.43 * z + 2.2; // medio paso entre las dos líneas (deja aire para la tilde de PERÚ)
    // punto a `d` mm perpendicular a la franja (hacia arriba a la derecha es negativo)
    const at = (d: number): [number, number] => [-Math.sin(a) * d, Math.cos(a) * d];
    const c = 0.149 * z - 0.6; // centro de mayúsculas + medio alto de la tilde
    const [x1, y1] = at(-off + c), [x2, y2] = at(off + c);
    return {
      bg: bg({ a: '#FFFFFF' }),
      layers: [
        shape('rect', side * 1.6, { h: W, rot, fill: '#D91023', name: 'Franja' }),
        text('ARRIBA', { font: 'Anton', size: z, color: '#FFFFFF', spacing: 0.4, rot, x: x1, y: y1 }),
        text('PERÚ', { font: 'Anton', size: z, color: '#FFFFFF', spacing: 0.6, rot, x: x2, y: y2 }),
      ],
    };
  },
};

export default plantilla;
