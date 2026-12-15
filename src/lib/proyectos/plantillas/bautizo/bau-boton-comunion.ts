import { arc, bg, dims, shape, text, type Template } from '../../../botones/templates/kit';

export default {
  order: 2,
  id: 'bau-boton-comunion', name: 'Pan y vino', style: 'Gráfico', occasion: 'Bautizo y comunión',
  make: (s) => {
    const { round } = dims(s), vino = '#5b1a2c', pan = '#f6ecd6';
    return {
      bg: bg({ a: vino }),
      layers: [
        shape('circle', 29, { name: 'Pan', fill: pan, y: round ? 0 : -3 }),
        shape('rect', 1.3, { name: 'Cruz de pie', h: 15, fill: vino, y: round ? 0 : -3 }),
        shape('rect', 9.6, { name: 'Cruz de lado', h: 1.3, fill: vino, y: round ? -2.6 : -5.6 }),
        ...(round
          ? [arc(s, 'MI PRIMERA COMUNIÓN', 'top', { name: 'Frase', font: 'Space Grotesk Variable', weight: 700, size: 4.4, spacing: 0.5, color: pan, inset: 6.6 }),
            arc(s, 'Santiago, 2027', 'bottom', { name: 'Nombre', font: 'DM Serif Display', size: 6, color: pan, inset: 6.6 })]
          : [text('MI PRIMERA COMUNIÓN', { name: 'Frase', font: 'Space Grotesk Variable', weight: 700, size: 3.1, spacing: 0.2, color: pan, y: -20.8, maxW: 43 }),
            text('Santiago, 2027', { name: 'Nombre', font: 'DM Serif Display', size: 6, color: pan, y: 17.4, maxW: 42 })]),
      ],
    };
  },
} satisfies Template;
