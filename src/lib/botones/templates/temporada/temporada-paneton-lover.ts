// temporada: Temporada: Navidad, Año Nuevo, Halloween y Canción Criolla (31 de octubre).
import { bg, dims, shape, text, type Template } from '../kit';

const plantilla: Template = {
  order: 2,
  // panetón dibujado (cúpula dorada + papel) con la palabra en el papel; azul y oro, nada de rojo/verde
  style: 'Retro', occasion: 'Navidad', id: 'temporada-paneton-lover', name: 'Panetón lover',
  make: (s) => {
    const { round } = dims(s);
    const k = round ? 1.12 : 1;
    const navy = '#2A4D85', gold = '#F2CC6B', cream = '#FFF4E0';
    const pw = 36 * k, ph = 15 * k, py = (round ? 0 : 1) + ph / 2 - 6; // papel
    const dw = pw + 3, dh = 14 * k, dy = py - ph / 2 - dh / 2 + 0.01; // cúpula
    // pasas sobre la cúpula (x relativa al ancho, altura sobre la base)
    const pasas: [number, number][] = [[-0.3, 0.35], [-0.05, 0.62], [0.22, 0.3], [0.36, 0.62], [-0.33, 0.72], [0.02, 0.22]];
    return {
      bg: bg({ kind: 'pattern', pattern: 'estrellas', a: gold, b: navy, c: cream, tile: 10, alpha: 0.28 }),
      layers: [
        shape('semicirculo', dw, { h: dh, y: dy, fill: gold, name: 'Cúpula' }),
        ...pasas.map(([fx, fy]) => shape('circle', 2.2 * k, { h: 1.7 * k, x: fx * dw * 0.9, y: dy + dh / 2 - fy * dh, fill: navy, name: 'Pasa' })),
        shape('rect', pw, { h: ph, y: py, fill: cream, name: 'Papel' }),
        text('PANETÓN', { font: 'Anton', size: 9.5 * k, color: navy, spacing: 0.3, y: py }),
        text('lover', { font: 'Pacifico', size: 8.5 * k, color: gold, y: py + ph / 2 + 7 * k, rot: -4 }),
      ],
    };
  },
};

export default plantilla;
