import { bg, dims, shape, text, type Template } from '../../../botones/templates/kit';
import { enCara } from '../_cara';
import { hueco } from '../_piezas';

/** Borde entre la foto y los números. */
const CORTE = 3;

export default {
  order: 34,
  id: 'amor-foto-reserva-fecha', name: 'Reserva la fecha', style: 'Fotos', occasion: 'Boda',
  make: (s) => {
    const { round } = dims(s);
    const x = round ? 14.6 : 17;
    const numero = (t: string, name: string, y: number) => text(t, { name, font: 'Abril Fatface', size: 14, color: '#f3d9a4', x, y });
    return enCara(s, {
      bg: bg({ kind: 'solid', a: '#1f3d3a' }),
      layers: [
        hueco('rect', 36 + CORTE, (CORTE - 36) / 2, 0, { h: 72, filter: { sat: -12, contrast: 4 } }),
        shape('rect', 5.4, { name: 'Franja', h: 72, x: CORTE, fill: '#f3d9a4' }),
        text('RESERVA LA FECHA', { name: 'Aviso', font: 'Bebas Neue', size: 4.4, spacing: 0.8, color: '#1f3d3a', x: CORTE, rot: -90 }),
        numero('12', 'Día', -14.4), numero('06', 'Mes', 0), numero('27', 'Año', 14.4),
        shape('cinta-adhesiva', round ? 20 : 25, { name: 'Etiqueta', h: 8, x: round ? -10.6 : -13.5, y: round ? 14.5 : 21, rot: -3, fill: '#fffaf0' }),
        text('Ana y José', { name: 'Novios', font: 'Pacifico', size: 4.8, color: '#1f3d3a', x: round ? -10.6 : -13.5, y: round ? 14.4 : 20.9, rot: -3, maxW: round ? 16.5 : 21 }),
      ],
    });
  },
} satisfies Template;
