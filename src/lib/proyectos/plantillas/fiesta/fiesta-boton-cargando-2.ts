import { boton, cada, caja, n, ov, pon, text } from '../_taller/_b';
const N = '#17181a', A = '#ffc21a';
export default { order: 11, id: 'fiesta-boton-cargando-2', name: 'Obra en curso', style: 'Gráfico', occasion: 'Baby shower',
  make: (s: any) => boton(s, A, () => [ pon('Franjas', N, cada(12, (i) => { const x = -44 + i * 8; return `M${n(x)} 40L${n(x + 12)} 15.6H${n(x + 16)}L${n(x + 4)} 40Z`; })), pon('Filo', N, caja(-40, 14.2, 80, 1.5)),
    text('OBRA', { name: 'Frase 1', font: 'Anton', size: 17, color: N, x: 0, y: -14.8, maxW: 40 }), text('EN CURSO', { name: 'Frase 2', font: 'Anton', size: 12.3, color: N, x: 0, y: 0, maxW: 46 }),
    text('entrega: junio 2027', { name: 'Entrega', font: 'Space Grotesk Variable', weight: 700, size: 4.6, color: N, x: 0, y: 9.4, maxW: 45 }) ]) };
