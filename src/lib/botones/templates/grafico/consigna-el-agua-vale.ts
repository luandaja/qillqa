// grafico: Gráfico (Swiss/Bauhaus), Minimal, Consignas y Punk.
import { bg, dims, shape, text, type Template } from '../kit';
import { crisp } from './_comun';

const plantilla: Template = {
  order: 5,
  style: 'Consignas', id: 'consigna-el-agua-vale', name: 'El agua vale',
  make: (s) => {
    const { round } = dims(s);
    const white = '#ffffff', sky = '#9ed8f5', deep = '#143d73';
    // dos líneas justificadas: mismo ancho, distinto tamaño
    const w1 = round ? 36 : 44, w2 = round ? 42 : 44;
    const s1 = w1 / 2.973, s2 = w2 / 1.743;
    const T = round ? -18.5 : -21.5;
    const T2 = T + 0.859 * s1 + 2.4;
    const bottom = T2 + 0.859 * s2;
    // olas suaves (cresta de 3 mm) y agua lisa hasta el corte
    const waveTop = bottom + 2.2, wh = 6, cut = round ? 34.5 : 30;
    return {
      bg: bg({ a: '#1f5aa6' }),
      layers: [
        text('EL AGUA', { font: 'Anton', size: s1, color: white, y: T + 0.578 * s1, ...crisp(0.8, 0.8, deep) }),
        text('VALE', { font: 'Anton', size: s2, color: white, y: T2 + 0.578 * s2, ...crisp(0.9, 0.9, deep) }),
        shape('ola', 80, { w: 80, h: wh, x: 2, y: waveTop + wh / 2, fill: sky, name: 'Olas' }),
        shape('rect', 80, { w: 80, h: cut - waveTop - wh + 1, y: (waveTop + wh - 0.5 + cut) / 2, fill: sky, name: 'Agua' }),
      ],
    };
  },
};

export default plantilla;
