import { scaleMade } from '../engine';
import { bg } from '../kit';
import { boton, girar, curva, hueco, pon, caja, redonda, text, type Nodo } from '../../../proyectos/plantillas/_taller/_b';
const A = '#12306b', G = '#f3b51b', C = '#fbf3df';
// figurita de álbum: se despega de la esquina y lleva los datos de la jugadora
export default { order: 12, id: 'fotos-crack-2', name: 'Figurita del álbum', style: 'Varsity', occasion: 'Deportes',
  make: (s: any) => boton(s, A, () => girar(scaleMade({ bg: bg({}), layers: [
    pon('Figurita, sombra', '#0a1e46', redonda(-18.6, -25.2, 39, 52, 1.2)), pon('Figurita', C, redonda(-19.6, -26.4, 39.2, 52, 1.2)),
    { ...hueco('rect', 36, 0, -6.6, { h: 36.4, name: 'Foto' }), photo: '', muestra: 'viajera@440,400,480,290' },
    pon('Pie', G, caja(-18, 11.6, 36, 12.4)), text('10', { name: 'Número', font: 'Anton', size: 10.4, color: A, x: -11.8, y: 17.9, maxW: 10.4 }),
    text('Ximena', { name: 'Nombre', font: 'Anton', size: 5.6, color: A, x: 5.2, y: 15.9, maxW: 22 }), text('delantera, 1,32 m', { name: 'Datos', font: 'Space Grotesk Variable', weight: 700, size: 2.75, color: A, x: 5.4, y: 20.8, maxW: 23.4 }),
    pon('Escudo', C, curva([[-15.4, -22.4, 1], [-11.4, -23.2, 1], [-7.4, -22.4, 1], [-7.4, -17.6], [-11.4, -12.8, 1], [-15.4, -17.6]])), pon('Escudo, mitad', A, curva([[-11.4, -22.2, 1], [-8.4, -21.6, 1], [-8.4, -17.8], [-11.4, -14.2, 1]])), pon('Escudo, otra mitad', G, curva([[-11.4, -22.2, 1], [-14.4, -21.6, 1], [-14.4, -17.8], [-11.4, -14.2, 1]])),
    // la esquina que ya se está despegando
    pon('Esquina, hueco', A, 'M9.4 -27.4H21V-15.4Z'), pon('Esquina doblada', '#d8c69c', curva([[9.4, -26.4, 1], [12.4, -20.6], [11.2, -16.4, 1], [15.2, -17], [19.6, -15.8, 1]])), pon('Esquina, luz', '#fffaf0', curva([[9.4, -26.4, 1], [12.4, -20.6], [11.2, -16.4, 1], [13.4, -19.4]])),
  ] }, 0.89).layers, -5, 0, 0.6)) };
