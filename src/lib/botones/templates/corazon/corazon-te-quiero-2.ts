import type { Layer } from '../../../proyectos/plantillas/_taller/_b';
import { bg, letra } from '../kit';
import { HILO, hebras, TELA } from '../../../proyectos/plantillas/lugares/_bordado';
import { heartPoints } from '../../config';
// la frase en cordoncillo de oro y el remate en letra de palote: una hilera de lentejuelas por trazo
const punto = (w: number, strokeColor: string) => ({ stroke: w, strokeColor });
export default { id: 'corazon-te-quiero-2', name: 'Te quiero mucho (lentejuelas)', style: 'Corazón', occasion: 'San Valentín', fits: ['heart'],
  make: () => ({ bg: bg({ a: TELA.guinda }), layers: [
    ...hebras('Puntada del borde', HILO.oro, 0.5, [heartPoints(50, 40) as any], 1.5),
    ...letra('cordoncillo', 'te quiero', { rotulo: 'Frase', caja: [9, 3.7], paso: 5, x: -1.325, y: -5.6 }, [
      ['hilo', { name: 'Frase, base', ...punto(1.5, HILO.bronce) }], ['hilo', { name: 'Frase, hilo', ...punto(1.15, HILO.oro) }], ['torsion', { name: 'Frase, torsión', ...punto(0.345, HILO.luz) }],
      ['punto', { name: 'Punto de la i', ...punto(2, HILO.oro) }], ['punto', { name: 'Punto de la i, huequito', ...punto(0.6, HILO.bronce) }], ['brillo', { name: 'Punto de la i, brillo', ...punto(0.48, HILO.luz) }]]),
    ...letra('lentejuelas', 'mucho', { rotulo: 'Remate', caja: [31, 15], paso: 0.84, x: 0.04, y: 7 }, [
      ['disco', { name: 'Remate, lentejuelas', ...punto(1.38, HILO.perla) }], ['disco', { name: 'Remate, huequitos', ...punto(0.414, '#c9a68c') }]]),
  ] as Layer[] }) };
