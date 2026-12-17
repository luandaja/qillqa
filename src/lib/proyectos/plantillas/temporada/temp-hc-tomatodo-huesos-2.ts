import { curva, ov, pon, text, type Nodo, type Pt } from '../_taller/_b';
import { justas } from '../_taller/_justa';
import { ACORDE, CUERDAS, TRASTES, clavijero, corta, en, mano } from '../_taller/_todos-mano';
// guitarra de pie, de 108 mm, y la mano de hueso que la agarra por los trastes desde el lado del asa
// la misma mano, con el antebrazo recortado para que no se salga del área
const CORTA = { ...ACORDE, huesos: ACORDE.huesos.map((h, i) => (i < 19 ? h : { ...h, a: [h.a[0], i === 19 ? 163 : 161] as Pt })) };
const W = '#f8f8f6', O = '#ea7b2e', K = 0.25, X = -3.4, Y = -23, G = -90, q = en(X, Y, K, G), m = mano(CORTA, { x: X, y: Y, k: K, g: G, aire: 0.75 });
const CAJA: Nodo[] = [[-5.4, 9, 1], [-11, 7], [-15.4, 12], [-13.4, 20.4], [-13.8, 26], [-20.4, 33.6], [-20, 45], [-10, 52.6], [0, 53.8], [10, 52.6], [20, 45], [20.4, 33.6], [13.8, 26], [13.4, 20.4], [15.4, 12], [11, 7], [5.4, 9, 1]].map(([x, y, e]): Nodo => e ? [X + x, y, 1] : [X + x, y]);
export default { order: 22, id: 'temp-hc-tomatodo-huesos-2', name: 'Criolla hasta los huesos (guitarra)', style: 'Ilustrado', occasion: 'Halloween y Canción Criolla', product: 'tomatodo', zone: 'frente', base: '#2a2c30',
  make: () => ({ layers: justas([
    pon('Mástil', O, corta([...TRASTES.slice(1, 8).map((x): [Pt, Pt, number] => [q(x, -25), q(x, 25), 0.9]), ...[-26, 26].map((y): [Pt, Pt, number] => [q(-126, y), q(62, y), 1.3]), [q(62, -27), q(62, 27), 1.4]], m.bordes, 0.9, () => false, 1.5)),
    pon('Cuerdas', O, corta([-12, 0, 12].map((y): [Pt, Pt, number] => [q(-126, y), q(62, y), 0.8]), m.bordes, 0.9, () => false, 2)),
    pon('Clavijero', O, clavijero(q), { holes: true }), pon('Caja', O, curva(CAJA) + ov(X, 22, 6.6) + `M${X - 7.5} 39.4h15v2.6h-15Z`, { holes: true }),
    pon('Dedos', W, m.d.slice(0, 16)), pon('Muñeca', W, m.d.slice(16)),
    text('criolla hasta los huesos', { name: 'Frase', font: 'Anton', size: 13, color: W, x: -31.4, y: 0, rot: -90, maxW: 107 }),
  ]) }) };
