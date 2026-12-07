// familia: Familia y ocasiones: San Valentín, Día de la Madre, Día del Padre, baby shower, boda y amistad.
import { bg, dims, shape, text, type Template } from '../kit';
import { drop } from './_comun';

const plantilla: Template = {
  order: 10,
  // MI CAUSITA: la palabra y una tajada de causa (papa amarilla, relleno y aceituna)
  id: 'familia-mi-causita', name: 'Mi causita', style: 'Gráfico', occasion: 'Amistad',
  make: (s) => {
    const { round } = dims(s);
    const cw = round ? 26 : 24, ch = cw * 0.7;
    const cy = round ? -12.5 : -11;
    const ink = '#14403A';
    return {
      bg: bg({ a: '#1F7368' }),
      layers: [
        shape('rounded', cw, { h: ch, x: 0.9, y: cy + 0.9, fill: ink, name: 'Sombra' }),
        shape('rounded', cw, { h: ch, y: cy, fill: '#F7C531', name: 'Causa' }),
        shape('rect', cw, { h: ch * 0.16, y: cy - ch * 0.14, fill: '#FFF4D6', name: 'Relleno' }),
        shape('rect', cw, { h: ch * 0.16, y: cy + ch * 0.2, fill: '#FFF4D6', name: 'Relleno' }),
        shape('circle', cw * 0.22, { h: cw * 0.17, y: cy - ch / 2 - 0.4, fill: ink, name: 'Aceituna' }),
        text('MI', { font: 'Archivo Black', size: 6, color: '#FFF4D6', spacing: 0.5, y: round ? 2 : 2.5 }),
        text('CAUSITA', { font: 'Anton', size: round ? 12.5 : 12, color: '#FFF4D6', spacing: 0.4, y: round ? 13 : 13.5, ...drop(ink, 0.9) }),
      ],
    };
  },
};

export default plantilla;
