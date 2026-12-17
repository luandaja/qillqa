import { boton, hueco, ov, linea, pon, curva, text, type Layer } from '../../../proyectos/plantillas/_taller/_b';
import { relieve } from '../../../proyectos/plantillas/_taller/_cusco-inti';
export default { order: 16, id: 'fotos-qosqo-inti', name: 'Qosqo (foto en el inti)', style: 'Andino', occasion: 'Día del Cusco',
  make: (s: any) => boton(s, '#6a1226', () => [
    ...relieve(28.2, 0, 0, false),
    { ...hueco('circle', 34.6, 0, 0), w: 37, photo: '', muestra: 'viajera@500,470,640,420' }, linea('Filo de la foto', '#f0c451', 0.7, ov(0, 0, 17.5)),
    pon('Casilla del nombre', '#f0c451', curva([[-9.4, 18.4, 1], [0, 20.4], [9.4, 18.4, 1], [12, 25.2, 1], [0, 27.6], [-12, 25.2, 1]]), { stroke: 0.5, strokeColor: '#7a4a12' }),
    text('Qosqo', { name: 'Nombre', font: 'DM Serif Display', size: 5.6, color: '#5a1020', y: 23.3, maxW: 17 }),
  ] as Layer[]) };
