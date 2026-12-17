import { azar, boton, ov, pon, text, type Layer, type Pt } from '../_taller/_b';
import { ligero } from '../lugares/_retablo';
import { borde, caballo, dentro, SILUETA } from './_caballo';
import { GRAGEA, M } from './_pan';
// el par de la wawa: el caballo de pan sobre el mantel rosado de la mesa de Todos los Santos, con grageas regadas
const ROSA = '#eab6c2', AQUI = [0.82, 1.2, 0.3] as const;
const regadas = (): Pt[] => {
  const r = azar(57), sil = SILUETA(...AQUI), out: Pt[] = [];
  for (let i = 0; i < 3000 && out.length < 46; i++) {
    const x = r(-32, 32), y = r(-31, 31);
    if (sil.some((p) => dentro(p, x, y) || borde(p, x, y) < 2.4) || (Math.abs(x) < 20 && y > 13.6 && y < 23.4) || out.some(([a, b]) => Math.hypot(a - x, b - y) < 3.6)) continue;
    out.push([x, y]);
  }
  return out;
};
export default { order: 14, id: 'san-boton-caballo', name: 'El caballo', style: 'Tipográfico', occasion: 'Todos los Santos', also: ['Comida'],
  make: (s: any) => boton(s, ROSA, () => {
    const g = regadas();
    return [
      pon('Mantel, bordado', '#dc97a8', g.map(([x, y]) => ligero(ov(x + 0.15, y + 0.3, 0.72)))),
      ...GRAGEA.map((c, i) => pon(`Grageas regadas ${i + 1}`, c, g.filter((_, j) => j % 5 === i).map(([x, y]) => ov(x, y, 0.68)))),
      ...caballo(...AQUI),
      text('Kenneth', { name: 'Nombre', font: 'Pacifico', size: 10.4, color: '#fff9ec', y: 18.6, maxW: 36, shadowX: 0.35, shadowY: 0.6, shadowBlur: 0, shadowColor: M.hondo }),
    ] as Layer[];
  }) };
