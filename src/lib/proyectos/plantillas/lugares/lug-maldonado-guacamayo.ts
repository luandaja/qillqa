// Puerto Maldonado, fauna: el guacamayo rojo y verde (Ara chloropterus) que se junta en las collpas de arcilla del Tambopata, visto de
// espaldas al posarse. Cada ala es un abanico: hombro rojo, franja verde y plumas de vuelo azules, en ese orden. La franja verde es lo
// que lo distingue del escarlata, que la tiene amarilla. La cara va pelada, con rayitas de plumas rojas.
import { bg, type Template } from '../../../botones/templates/kit';
import type { Nodo } from './_dibujo';
import { curva, punto } from './_retablo';
import { pie } from './_pie';
import { abanico, estera, FIBRA as F, franja, letrero, rueda, tejedora, type Horma, type Tinte } from './_tamshi';

export default { order: 27, id: 'lug-maldonado-guacamayo', name: 'Puerto Maldonado, el guacamayo', style: 'Lugares', occasion: 'Lugares del Perú', fits: ['square'],
  make: () => {
    const t = tejedora();
    const V = '#6d4a5c', CY = 7.6; // toda el ave, más abajo: arriba va el nombre
    t.pano('Estera', abanico(66), [-18.6, 28, 1.55], [-38, 38, 2.1], (u, _v, _x, y) => y < -13.6 ? null : Math.abs(u - 13) < 2.3 ? 'palillo' : 'cruda', { varilla: F.tamshi, largo: 0.7, gv: 0.7 });
    franja(t, -28, -12.6, '#74245f', 'sanipanga', true); t.ondas('Franja', 'sanipanga', estera, -12.7, 1.5, [-28, 28, 3.5], 0.7);
    for (const s of [1, -1] as const) {
      const A = 8, B = 92, h: Horma = (u, v) => rueda(s * 1.9, 3 + CY)(u, -90 + s * v), l = (v: number) => (18.4 + 3 * Math.sin(((v - A) / (B - A)) * Math.PI * 0.95)) / 21, hv: Horma = (u, v) => h(3.6 + (u - 3.6) * l(v), v);
      const arco = (u: number): Nodo[] => Array.from({ length: 7 }, (_, i): Nodo => { const [x, y] = hv(u, A - 1.5 + ((B - A + 3) * i) / 6); return i === 0 || i === 6 ? [x, y, 1] : [x, y]; });
      t.fondo('Alas, sombra', F.huito, curva([...arco(21.7), ...arco(3).reverse()]));
      t.pano('Alas', hv, [4, 21.2, 1.2], [A, B, 7], (u): Tinte => u < 9.4 ? 'achiote' : u < 12.8 ? 'verde' : u < 18.6 ? 'azul' : 'celeste', { varilla: V });
      t.ondas('Alas', 'celeste', hv, 21.3, 1.3, [A, B, 7], 0.55);
    }
    // cola: larga, roja con la punta azul
    const cola: Horma = (u, v) => [v * (2.3 - 0.11 * (u - 12)), u];
    t.fondo('Cola, sombra', F.huito, curva([[-2.9, 10, 1], [2.9, 10, 1], [2.5, 15], [1.5, 20.2], [0, 22, 1], [-1.5, 20.2], [-2.5, 15]]));
    t.pano('Cola', cola, [11, 20.8, 1.08], [-1, 1, 0.5], (u): Tinte => u < 14.4 ? 'celeste' : u > 18.6 ? 'azul' : 'achiote', { varilla: V });
    // cuerpo
    const cuerpo: Horma = (u, v) => [v * 3.3 * Math.sqrt(Math.max(0.05, 1 - ((u - CY + 0.4) / 7.4) ** 2)), u + 0.5 * (1 - v * v)];
    t.fondo('Cuerpo, sombra', F.huito, curva(([[0, -7], [3, -5.4], [4, -0.6], [3.3, 4], [0, 6.2], [-3.3, 4], [-4, -0.6], [-3, -5.4]] as Nodo[]).map(([x, y]): Nodo => [x, y + CY])));
    t.pano('Cuerpo', cuerpo, [CY - 5, CY + 5.4, 1.1], [-1, 1, 0.5], (u): Tinte => u > CY + 3 ? 'celeste' : 'achiote', { varilla: V });
    // cabeza de perfil: pico claro arriba, negro abajo
    const baja = (p: Nodo[]): Nodo[] => p.map(([x, y, e]): Nodo => { const X = x * 1.12 - 0.4, Y = (y + 9) * 1.12 - 8.6 + CY; return e ? [X, Y, 1] : [X, Y]; }), pt = (x: number, y: number) => baja([[x, y]])[0];
    t.fondo('Cabeza, sombra', F.huito, curva(baja([[-4, -8.6], [-3, -12], [0.2, -13.6], [3.4, -13], [5.8, -11.6], [7.3, -8.8], [6.8, -5.4, 1], [5.2, -5.2], [3.4, -4.6], [0, -4.4], [-3, -5.6]])));
    t.pano('Cabeza', rueda(pt(0, -8.9)[0], pt(0, -8.9)[1]), [0.3, 4.7, 1.1], [0, 360, 36], () => 'achiote', { varilla: V, largo: 0.86 });
    t.fondo('Cara', F.cruda, curva(baja([[1, -11.2], [3, -12], [4.2, -10.6], [3.9, -8.2], [2.4, -6.6], [0.9, -8]])));
    t.raya('Cara, plumitas', F.achiote, 0.26, curva(baja([[1.4, -8.8], [2.4, -8.3], [3.5, -8.6]]), true), curva(baja([[1.7, -7.8], [2.4, -7.4], [3.2, -7.6]]), true));
    t.fondo('Pico, abajo', '#171528', curva(baja([[3.2, -7.8, 1], [5, -7.4], [4.9, -5.7], [3.2, -5.9]])));
    t.fondo('Pico', F.paja, curva(baja([[3.9, -11.9, 1], [5.6, -11], [6.7, -8.8], [6.5, -6.1, 1], [5.5, -7.8], [4, -8.2, 1]])));
    t.fondo('Ojo', F.palillo, punto(...(pt(2.5, -10.2) as unknown as [number, number]), 0.8)); t.fondo('Pupila', F.huito, punto(...(pt(2.6, -10.2) as unknown as [number, number]), 0.4));
    letrero(t, 'PUERTO', -21.6, 2, 0.8, 0.4, 'cruda', F.tamshi); letrero(t, 'MALDONADO', -18.2, 3.2, 0.95, 0.66, 'palillo', F.naranja);
    return { bg: bg({ a: F.paja }), layers: [...t.capas(), ...pie('Guacamayo', F.cruda)] };
  } } satisfies Template;
