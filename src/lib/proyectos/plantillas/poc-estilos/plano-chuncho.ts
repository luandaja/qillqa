// POC flat motion graphics: Qhapaq Ch'unchu.
import type { Template } from '../../../botones/templates/kit';
import type { Pt } from '../lugares/_dibujo';
import { caja, pildora, piezaPlano, pol, punto } from './_plano';

const ROJO = '#e2433b', AMARILLO = '#ffc83d', AZUL = '#3a6fe0';
const make = () => piezaPlano({
  fondo: '#2b1640', circulo: '#3d2160', acentos: ['#ff7a59', AMARILLO, '#58d3c4'], banda: '#140b1f', letra: '#ffffff', nombre: 'QHAPAQ CH’UNCHU', que: 'GUARDIANES DE LA VIRGEN',
  figura: (l) => {
    // cabellera y cintas
    l.pinta('Cabellera', '#140f18', caja(0, -2.5, 15.4, 18, 5));
    for (const [i, c] of [[0, ROJO], [1, AMARILLO], [2, '#2fb37a']] as const) l.pinta(`Cintas ${i}`, c, pildora([-(7.6 + i * 1.1), -9], [-(8.6 + i * 1.6), 6], 0.9), pildora([7.6 + i * 1.1, -9], [8.6 + i * 1.6, 6], 0.9));
    // plumas: píldoras en abanico alto, de tres colores, con una fila corta adelante
    const plumas = (L: number, k: number, ab: number, cols: string[], nom: string) => {
      const por: Record<string, string[]> = {};
      for (let i = 0; i < k; i++) { const t = (i / (k - 1)) * 2 - 1, x = t * 6.4, y = -12.4, a = -Math.PI / 2 + t * ab, c = cols[i % cols.length]; (por[c] ??= []).push(pildora([x, y], [x + Math.cos(a) * L * (1 - Math.abs(t) * 0.18), y + Math.sin(a) * L * (1 - Math.abs(t) * 0.18)], 1.5)); }
      Object.entries(por).forEach(([c, d], j) => l.pinta(`${nom} ${j}`, c, ...d));
    };
    plumas(11.5, 11, 0.5, [ROJO, AMARILLO, AZUL], 'Plumas');
    plumas(6.5, 7, 0.4, ['#ffffff', ROJO], 'Plumas de adelante');
    l.pinta('Vincha', '#9b1d4a', caja(0, -11.8, 15.4, 2.6, 1.3));
    l.pinta('Vincha, espejos', '#9ff0ff', punto(-4.6, -11.8, 0.7), punto(0, -11.8, 0.7), punto(4.6, -11.8, 0.7));
    // cuerpo: unku en dos tonos, cuello dorado y la franja con rombos
    l.pinta('Unku', ROJO, caja(0, 18, 38, 26, 9));
    l.pinta('Unku, sombra', '#b72f2f', 'M0 5.1H10A9 9 0 0 1 19 14.1V31H0Z');
    l.pinta('Cuello', AMARILLO, punto(0, 5.2, 6.2, 3));
    l.pinta('Franja', '#1d1420', caja(0, 11.5, 26, 2.8, 1.4));
    l.pinta('Franja, rombos', AMARILLO, ...[-10, -6, -2, 2, 6, 10].map((x) => pol([x, 10.6], [x + 0.9, 11.5], [x, 12.4], [x - 0.9, 11.5])));
    // la máscara: aro de plata, la cara con su lado en sombra, y la malla en unas pocas diagonales
    l.pinta('Aro', '#aab4c0', punto(0, -4.4, 6.2, 7.5));
    l.pinta('Máscara', '#ffe1cf', punto(0, -4.4, 5.3, 6.6));
    l.pinta('Máscara, sombra', '#f2c7b0', 'M0 -11A5.3 6.6 0 0 1 0 2.2Z');
    l.pinta('Ojos', '#ffffff', punto(-2.3, -5.4, 1.1, 0.8), punto(2.3, -5.4, 1.1, 0.8));
    l.pinta('Iris', AZUL, punto(-2.2, -5.4, 0.55), punto(2.4, -5.4, 0.55));
    l.pinta('Rasgos', '#2a1520', pildora([-3.6, -7.9], [-1.1, -7.5], 0.5), pildora([3.6, -7.9], [1.1, -7.5], 0.5), punto(2.9, -1.6, 0.4));
    l.pinta('Nariz', '#e8ad95', pol([0, -6.2], [0.95, -1.6], [0, -1.5]));
    l.pinta('Boca', ROJO, pildora([-0.7, 0.4], [0.7, 0.4], 0.6), pildora([-3.4, -6.5], [-1.2, -6.5], 0.22), pildora([3.4, -6.5], [1.2, -6.5], 0.22));
    // la chonta y su penacho, y la mano
    l.pinta('Chonta', '#3a2418', pildora([15.6, 15], [16.4, -19], 0.9), pol([15.6, -18.6], [17.2, -18.6], [16.4, -22.6]));
    l.pinta('Penacho', ROJO, pildora([16.2, -15.5], [18.6, -11.8], 1.1), pildora([16.2, -15.5], [13.9, -11.9], 1.1), pildora([16.3, -15.5], [16.6, -11.2], 1.1));
    const mano: Pt = [16, 3.6];
    l.pinta('Mano', '#f6c2a0', caja(mano[0], mano[1], 3.4, 3.8, 1.5));
    l.pinta('Mano, sombra', '#df9f7f', 'M14.3 4.6H17.7V4.9A1.5 1.5 0 0 1 16.2 5.5H15.8A1.5 1.5 0 0 1 14.3 4.9Z', pildora([14.9, 3.1], [16.4, 3.1], 0.3), pildora([14.9, 4], [16.4, 4], 0.3));
  },
});
export default { order: 5, id: 'poc-plano-chuncho', name: 'POC flat: Qhapaq Ch’unchu', style: 'POC', occasion: 'Virgen del Carmen', fits: ['square'], make } as Template;
