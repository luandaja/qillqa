import { HILOS } from '../plantillas/insignias/_parche';
import type { Piece, Project } from '../proyecto';

const insignia = (molde: string, label: string, tone: number): Piece => ({ template: `ins-boton-${molde}`, label, tone });
const MOLDES = [
  { template: 'ins-boton-10k', label: 'Carrera' }, { template: 'ins-boton-nevado', label: 'Cumbre' }, { template: 'ins-boton-libros', label: 'Lectura' },
  { template: 'ins-boton-nadar', label: 'Agua' }, { template: 'ins-boton-chicha', label: 'Chicha' },
];

// Logros: insignias bordadas, una por cada cosa que se consigue, como las de especialidad de los scouts.
export default [
  {
    id: 'col-insignias', name: 'Mis insignias', occasion: 'Insignias y medallas', kind: 'serie',
    about: 'Una insignia bordada por cada cosa que lograste, como las de los scouts. Escribes qué fue y cuándo, y la siguiente sale en otro color.',
    pieces: [insignia('10k', 'Primeros 10K', 0), insignia('nevado', 'Ausangate', 1), insignia('libros', '12 libros', 2), insignia('nadar', 'Nadar', 3), insignia('chicha', 'Chicha', 4)],
    serie: {
      add: 'Otra insignia', tones: HILOS, molds: MOLDES,
      ask: [{ layer: 'Logro', label: '¿Qué lograste?', hint: 'SUBÍ AL MISTI' }, { layer: 'Fecha', label: '¿Cuándo?', hint: 'AGOSTO 2027' }],
    },
  },
] satisfies Project[];
