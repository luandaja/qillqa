// temporada: Temporada: Navidad, Año Nuevo, Halloween y Canción Criolla (31 de octubre).
import { bg, dims, shape, text, type Template } from '../kit';
import { turn } from './_comun';

const plantilla: Template = {
  order: 10,
  // cajón peruano inclinado que sale por abajo; «A MOVER EL» arriba y «CAJÓN» en la tapa
  style: 'Retro', occasion: 'Canción Criolla', id: 'temporada-a-mover-el-cajon', name: 'A mover el cajón',
  make: (s) => {
    const { round } = dims(s);
    const k = round ? 1.1 : 1;
    const red = '#C1121F', wood = '#E3B47A', dark = '#4A2511', cream = '#FFF4E0';
    const rot = -6, cx = 0, cy = 14 * k, cw = 32 * k, ch = 46 * k, edge = 2.4 * k;
    const at = (x: number, y: number) => turn(cx + x, cy + y, rot, cx, cy);
    const [tx, ty] = at(0, -8 * k);
    const screw = (sx: number) => {
      const [x, y] = at(sx * (cw / 2 - edge - 2 * k), -ch / 2 + edge + 2 * k);
      return shape('circle', 1.8 * k, { x, y, fill: dark, name: 'Tornillo' });
    };
    return {
      bg: bg({ a: red }),
      layers: [
        shape('rect', cw, { h: ch, x: cx + 3.2 * k, y: cy - 1.4 * k, rot, fill: dark, name: 'Fondo' }),
        shape('rect', cw, { h: ch, x: cx, y: cy, rot, fill: dark, name: 'Cajón' }),
        shape('rect', cw - 2 * edge, { h: ch - 2 * edge, x: cx, y: cy, rot, fill: wood, name: 'Tapa' }),
        screw(-1), screw(1),
        text('CAJÓN', { font: 'Anton', size: 10 * k, color: dark, spacing: 0.4, x: tx, y: ty, rot }),
        text('A MOVER EL', { font: 'Bebas Neue', size: 7.5 * k, color: cream, spacing: 0.6, y: -17.5 * k }),
      ],
    };
  },
};

export default plantilla;
