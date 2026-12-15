import { cerca, cielo, claro, fondoCerca, fondoLejos, onda, tierra } from '../_coleccion';
import { dib, disco, lugar, raya } from './_lugar';

const palma = (x: number, y: number, h: number) => { const t = y - h; return `M${x - 0.5} ${y}L${x - 0.3} ${t}H${x + 0.4}L${x + 0.7} ${y}Z${[-170, -140, -95, -45, -8].map((a) => { const r = (a * Math.PI) / 180, c = 4.4 * Math.cos(r), s = 2.6 * Math.sin(r); return `M${x} ${t}Q${(x + c * 0.5).toFixed(2)} ${(t + s - 1.8).toFixed(2)} ${(x + c).toFixed(2)} ${(t + s + 1.8).toFixed(2)}Q${(x + c * 0.5).toFixed(2)} ${(t + s).toFixed(2)} ${x} ${t + 0.7}Z`; }).join('')}`; };
export default lugar({
  id: 'ica', order: 17, nombre: 'Ica', dato: 'Oasis de Huacachina', tono: 0,
  dibujo: () => [
    fondoLejos(onda(-25, 25, 40, (t) => -1 - 13 * Math.sin(Math.PI * t) ** 1.6 * (0.8 + 0.2 * Math.cos(6 * t)))),
    dib('Sombra', cerca, 'M-1 -13.6Q4 -6 1.6 0Q0.6 3 4 6H26V1Q14 -4 8 -8.6Q4 -12.4 -1 -13.6Z'),
    fondoCerca([[-19, 3], [-10, 2.4], [10, 2.4], [19, 3]], { fill: tierra }),
    dib('Laguna', cielo, disco(0, 6, 16, 2.6)),
    dib('Reflejo', claro, raya(-4, 5, 8, 0.5), raya(5, 6.6, 9, 0.5)),
    dib('Palmeras', tierra, palma(-14.6, 4, 11), palma(-9.6, 3, 8), palma(13.4, 4, 10)),
  ],
});
