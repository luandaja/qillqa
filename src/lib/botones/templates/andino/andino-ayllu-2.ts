import { letra } from '../kit';
import { boton, cada, hueco, linea, ov, type Layer } from '../../../proyectos/plantillas/_taller/_b';
import { chumpi, LANA } from '../../../proyectos/plantillas/_taller/_cusco-tela';
// el aro es un solo chumpi: trece hilos de ancho, pallay blanco sobre rojo, y la palabra tejida en la misma faja
const K = 200, orilla = cada(13, (y) => (y === 12 ? 'n' : '.').repeat(K));
export default { order: 9, style: 'Andino', id: 'andino-ayllu-2', name: 'Ayllu (foto y tejido)',
  make: (s: any) => boton(s, LANA.r, () => [
    { ...hueco('circle', 39.6, 0, 0), w: 42, photo: '', muestra: 'familia@500,380,620,380' },
    ...letra('faja', 'Ayllu', { rotulo: 'Nombre', caja: [58, 58], paso: 58.4 / 58 }, [
      ['pallay-afuera', { name: 'Faja, hilo blanco', fill: LANA.c }], ['pallay-adentro', { name: 'Faja, hilo blanco 2', fill: LANA.c }], ['palabra', { name: 'Palabra tejida', fill: LANA.c }]]),
    ...chumpi(orilla, 29.2, 19.6, { n: LANA.k }), linea('Orilla', LANA.y, 0.7, ov(0, 0, 19.6)),
  ] as Layer[]) };
