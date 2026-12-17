import { arco, boton, curva, pon, type Layer } from '../_taller/_b';
import { escudo } from '../_taller/_estudio-escudo';
// insignia de solapa: el mismo escudo del polo, con el esmalte azul y la promo en el aro
const ORO = '#d9a93f', AZUL = '#16306b', NOCHE = '#0f224f';
const disco = (r: number) => `M${-r} 0a${r} ${r} 0 1 1 ${2 * r} 0a${r} ${r} 0 1 1 ${-2 * r} 0Z`;
export default { order: 16, id: 'fiesta-boton-promo-2', name: 'Escudo de promo (colegio)', style: 'Varsity', occasion: 'Graduación',
  make: (s: any) => boton(s, NOCHE, () => [ pon('Esmalte del centro', AZUL, disco(20.6)), pon('Aro de metal', ORO, disco(21.4) + disco(20.5), { holes: true }), pon('Canto', ORO, disco(28.2) + disco(27.4), { holes: true }),
    ...escudo(ORO, 0.76, 0, 0.6),
    arco('PROMO 2026', 24.4, 'arriba', { name: 'Promo', font: 'Archivo Black', size: 4.3, color: ORO, spacing: 0.9, maxW: 66 }), arco('5.º B', 24.4, 'abajo', { name: 'Sección', font: 'Archivo Black', size: 4.3, color: ORO, spacing: 0.7, maxW: 60 }) ] as Layer[]) };
