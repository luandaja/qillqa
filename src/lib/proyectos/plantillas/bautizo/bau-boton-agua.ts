import { bg, dims, ring, text, type Template } from '../../../botones/templates/kit';

export default {
  order: 1,
  id: 'bau-boton-agua', name: 'Ondas de agua', style: 'Minimal', occasion: 'Bautizo y comunión',
  make: (s) => {
    const { round } = dims(s), top = round ? -27 : -24;
    return {
      bg: bg({ a: '#eaf1f3' }),
      layers: [
        ...[10, 18.5, 28, 38.5, 50].map((w, i) => ring('circle', w, 0.9 - i * 0.12, '#8fb4c2', { name: `Onda ${i + 1}`, y: top })),
        text('Micaela', { name: 'Nombre', font: 'DM Serif Display', size: 12.4, color: '#1f4454', y: 6.4, maxW: round ? 46 : 42 }),
        text('mi bautizo', { name: 'Frase', font: 'Instrument Serif', size: 5.6, color: '#1f4454', y: 14.6, maxW: 34 }),
        text('14.2.2027', { name: 'Fecha', font: 'Instrument Serif', size: 4.6, color: '#1f4454', y: 20.6, maxW: 26 }),
      ],
    };
  },
} satisfies Template;
