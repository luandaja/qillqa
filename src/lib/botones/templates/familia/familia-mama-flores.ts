import { arco, boton, girar, hueco, pincelada, type Layer } from '../../../proyectos/plantillas/_taller/_b';
import { lienzo } from '../../../proyectos/plantillas/lugares/_retablo';
import { capullo, hojas, qantu } from '../../../proyectos/plantillas/_taller/_madre-flores';
export default { id: 'familia-mama-flores', name: 'Mamá con qantu', style: 'Fotos', occasion: 'Día de la Madre',
  make: (s: any) => boton(s, '#f7ecd6', () => { const l = lienzo();
    l.pinta('Rama', '#6d4a2c', pincelada([[-9, 31, 1.7], [-19, 24, 1.6], [-25, 12, 1.5], [-26.4, -2, 1.3], [-23, -14, 1.1], [-15, -22.6, 0.9], [-4, -26, 0.7], [5, -25.4, 0.4]]), pincelada([[-25.6, 6, 1], [-22.6, 2.6, 0.8], [-20, 2.4, 0.5]]), pincelada([[-22.4, -15, 0.9], [-18, -15.6, 0.7], [-15.6, -13.8, 0.5]]));
    hojas(l, [[-14, 27, 200, 6], [-18, 24.8, -60, 6], [-23, 17, 170, 5.6], [-24.4, 14, -50, 6], [-26, 5, 200, 4.6], [-26.2, -4, -150, 4.6], [-25.2, -8, -40, 5], [-21.6, -16, -130, 5.6], [-17, -21, -120, 5.4], [-10, -24.6, -70, 4.6], [-4, -26, 35, 5], [3, -25.6, -20, 5]], '#3f7d45', '#a6cf63');
    qantu(l, -20, 2, 2, 0.95); qantu(l, -15.8, -14, -14, 0.82); qantu(l, -7, -25.4, -30, 0.74); capullo(l, 2, -25.6, -24, 0.62);
    return [hueco('circle', 42, 2.4, 0.4, { name: 'Foto' }) , ...l.capas()].map((c: any) => c.name === 'Foto' ? { ...c, photo: '', muestra: 'mama@560,470,520,340' } : c).concat(
      girar([arco('mamá linda', 25.2, 'abajo', { name: 'Frase', font: 'DM Serif Display', size: 4.8, color: '#8c1239', maxW: 32 })], -34)) as Layer[]; }) };
