import { boton, text, type Layer } from '../_taller/_b';
import { ojota } from '../_taller/_padre-ojota';
export default { order: 3, id: 'fam-boton-tayta-2', name: 'Tayta, las ojotas', style: 'Ilustrado', occasion: 'Día del Padre',
  make: (s: any) => boton(s, '#dd9a2c', () => [
    ...ojota('Ojota grande', 0, -7.2, 0.53, 80, false, { suela: '#231a17', canto: '#5a4a40', planta: '#3b2d27', tira: '#c8281f', cruce: '#9c1a17', clavo: '#f3e3c0' }),
    ...ojota('Ojotita', -9.2, -6.4, 0.235, 64, false, { suela: '#f3e3c0', canto: '#c9ac78', planta: '#e2c996', tira: '#c8281f', cruce: '#9c1a17', clavo: '#231a17' }),
    text('tayta', { name: 'Palabra', font: 'Fraunces Variable', weight: 900, size: 15, color: '#231a17', y: 14.6, maxW: 42 }),
  ] as Layer[]) };
