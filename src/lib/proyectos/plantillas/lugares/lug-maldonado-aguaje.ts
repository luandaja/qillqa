// Puerto Maldonado, flora: el aguaje (Mauritia flexuosa), la palmera de los suelos inundados. De su cogollo sale una de las fibras
// de la cestería ese eja, y su hoja ya viene en abanico: por eso cada una está tejida como un abanico, con las varillas abiertas
// desde el pecíolo. Todas nacen del mismo cogollo, y de él cuelgan los racimos de frutos rojo vino, cubiertos de escamas.
import { bg, type Template } from '../../../botones/templates/kit';
import type { Nodo, Pt } from './_dibujo';
import { curva } from './_retablo';
import { pie } from './_pie';
import { abanico, estera, FIBRA as F, franja, letrero, onda, rueda, tejedora, type Tinte } from './_tamshi';

export default { order: 27, id: 'lug-maldonado-aguaje', name: 'Puerto Maldonado, el aguaje', style: 'Lugares', occasion: 'Lugares del Perú', fits: ['square'],
  make: () => {
    const t = tejedora(), CY = -5.2;
    // cielo de palillo y naranja; agua quieta abajo
    t.pano('Estera', abanico(46), [-33.6, 9.4, 1.55], [-41, 41, 2.65], (u, _v, _x, y): Tinte | null => y > 9.4 ? null : u > -3 || (u > -20 && u < -15.4) ? 'naranja' : 'palillo', { varilla: '#b9781f', largo: 0.72, gv: 0.6 });
    t.fondo('Agua', F.huito, 'M-28 8.6H28V15H-28Z'); t.pano('Agua', onda, [9.2, 15.2, 1.2], [-28, 28, 2.5], (_u, v, _x, _y, i): Tinte => Math.abs(v) < 2.6 ? 'tamshi' : i % 2 ? 'azul' : 'celeste', { largo: 0.8 });
    // tronco alto y parejo
    t.fondo('Tronco, sombra', F.huito, curva([[-1.8, 10.4, 1], [-1.5, 2], [-1.4, CY, 1], [1.4, CY, 1], [1.5, 2], [1.8, 10.4, 1]]));
    t.pano('Tronco', estera, [CY, 10.2, 1.2], [-1.1, 1.1, 1.1], () => 'paja', { varilla: F.tamshi });
    // hoja costapalmada: ruedo completo de puntas largas adelante y cortas junto al pecíolo, que entra hasta media hoja
    const hoja = (g: number, l: number, R: number, G: string, base: string, q?: Tinte) => {
      const a = (g * Math.PI) / 180, x = Math.cos(a) * l, y = CY + Math.sin(a) * l, A = g - 148, B = g + 148, k = q ? 19 : 13, dv = (B - A) / k, r = rueda(x, y), largo = (v: number) => R * (0.54 + 0.46 * ((1 + Math.cos(((v - g) * Math.PI) / 180)) / 2) ** 1.4), h = (u: number, v: number): Pt => r(u * largo(v), v);
      const ruedo = (m: number): Nodo[] => [[...r(0.5 + m, g + 180), 1], ...Array.from({ length: k }, (_, i): Nodo[] => { const v = A + i * dv, o = (p: Pt): Nodo => [p[0], p[1], 1], e = (u: number, w: number) => o(r(u * largo(w) + m, w)); return [e(0.6, v + dv * 0.03), e(1, v + dv * 0.5), e(0.6, v + dv * 0.97)]; }).flat()];
      const peciolo: Nodo[] = [[0, CY], [x * 0.5, CY + (y - CY) * 0.5 - Math.abs(Math.cos(a)) * 0.8], [x, y]];
      t.fondo(`${G}, borde`, F.huito, curva(ruedo(0.34))); t.fondo(G, base, curva(ruedo(0)));
      if (!q) { t.raya(`${G}, pecíolos`, base, 0.8, curva(peciolo, true)); return; }
      t.pano(`${G}, tejido`, h, [0.24, 0.7, 0.23], [A + 4, B - 4, 18], () => q, { largo: 0.74, grueso: 0.72 });
      t.raya(`${G}, pecíolos, borde`, F.huito, 1.2, curva(peciolo, true)); t.raya(`${G}, pecíolos`, F.palillo, 0.66, curva([...peciolo, [x + Math.cos(a) * R * 0.5, y + Math.sin(a) * R * 0.5]], true));
    };
    for (const g of [-64, -116, -14, 194]) hoja(g, 8.4, 5.4, 'Hojas de atrás', '#24503a');
    for (const g of [8, 172, -39, -141, -90]) hoja(g, 9.6, 6.6, 'Hojas', F.monte, 'verde');
    // racimos: nacen del cogollo, se arquean y cuelgan cargados
    for (const s of [1, -1]) {
      const eje: Nodo[] = [[0, CY + 0.4], [s * 3, CY + 0.5], [s * 4.9, CY + 2.6], [s * 5.2, CY + 12]];
      t.raya('Racimos, borde', F.huito, 1.2, curva(eje, true)); t.raya('Racimos', F.tamshi, 0.7, curva(eje, true));
      [2, 3, 2, 3, 2, 1].forEach((c, f) => { for (let i = 0; i < c; i++) { const X = +(s * 5.2 + (i - (c - 1) / 2) * 2.1).toFixed(2), Y = +(CY + 3.7 + f * 1.62).toFixed(2); t.raya('Frutos, borde', F.huito, 2.3, `M${X} ${Y}v.2`); t.raya('Frutos', '#bf3327', 1.8, `M${X} ${Y}v.2`); t.raya('Frutos, escamas', F.naranja, 0.2, `M${(X - 0.6).toFixed(1)} ${Y}l.4 .4l.4 -.4l.4 .4`); } });
    }
    // cogollo: las vainas de donde sale todo
    t.fondo('Cogollo, borde', F.huito, curva([[-1.9, CY + 2.4, 1], [-1.9, CY - 0.4], [0, CY - 2.6, 1], [1.9, CY - 0.4], [1.9, CY + 2.4, 1]])); t.fondo('Cogollo', F.paja, curva([[-1.45, CY + 2, 1], [-1.45, CY - 0.2], [0, CY - 1.9, 1], [1.45, CY - 0.2], [1.45, CY + 2, 1]])); t.raya('Cogollo, vainas', F.tamshi, 0.34, `M-.9 ${CY + 1.8}L0 ${CY - 0.6}L.9 ${CY + 1.8}`);
    franja(t, 14.8, 28, '#74245f', 'sanipanga');
    letrero(t, 'PUERTO', 16, 1.8, 0.8, 0.38, 'cruda', F.tamshi); letrero(t, 'MALDONADO', 19.1, 3, 0.95, 0.64, 'palillo', F.naranja);
    return { bg: bg({ a: '#c98a2b' }), layers: [...t.capas(), ...pie('Aguaje', F.cruda, { cantonera: '#74245f', filo: F.rosado })] };
  } } satisfies Template;
