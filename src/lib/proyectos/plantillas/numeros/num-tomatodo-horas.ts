import { shape, text, type AreaTemplate } from '../../../botones/templates/kit';
import { VINYLS } from '../../../productos/catalogo';

const HORAS = ['7 am', '9 am', '11 am', '1 pm', '3 pm', '5 pm'];
export default {
  order: 9,
  id: 'num-tomatodo-horas', name: 'Agua por horas', style: 'Números', occasion: 'Números y récords',
  product: 'tomatodo', zone: 'frente', base: '#f3efe6',
  make: ({ w, h }) => {
    const paso = (h - 14) / HORAS.length, x = -w / 2;
    return {
      layers: HORAS.flatMap((t, i) => {
        const y = -h / 2 + 7 + paso * (i + 0.5);
        return [
          shape('rect', w * 0.34, { name: `Marca ${i + 1}`, h: 2.4, x: x + w * 0.17, y, fill: VINYLS.azul }),
          text(t, { name: `Hora ${i + 1}`, font: 'Anton', size: 11.5, color: VINYLS.azul, x: x + w * 0.69, y: y + 1.6, maxW: w * 0.58 }),
        ];
      }),
    };
  },
} satisfies AreaTemplate;
