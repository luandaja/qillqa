import type { Project } from '../proyecto';

// Planchas de stickers: varias formas que se imprimen y se cortan en la misma hoja.
export default [
  {
    id: 'stk-plancha-alto', name: 'Alto en…', occasion: 'Grupo de amigos', kind: 'familia',
    about: 'Un octógono por cada exceso del grupo.',
    pieces: [
      { template: 'stk-alto', label: 'Drama' },
      { template: 'stk-alto', label: 'Chisme', texts: { Qué: 'CHISME' } },
      { template: 'stk-alto', label: 'Sueño', texts: { Qué: 'SUEÑO' } },
      { template: 'stk-alto', label: 'Cafeína', texts: { Qué: 'CAFEÍNA' } },
    ],
  },
  {
    id: 'stk-plancha-sistemas', name: 'Para la laptop', occasion: 'Programadores', kind: 'set',
    about: 'Cuatro stickers de formas distintas para la tapa de la laptop.',
    pieces: [
      { template: 'stk-terminal', label: 'Terminal' },
      { template: 'stk-maquina', label: 'Excusa' },
      { template: 'stk-404', label: '404' },
      { template: 'stk-alto', label: 'Octógono', texts: { Qué: 'BUGS' } },
    ],
  },
  {
    id: 'stk-plancha-cusco', name: 'Recuerdo del Cusco', occasion: 'Día del Cusco', kind: 'set',
    about: 'Para quien vino, subió y pudo respirar.',
    pieces: [
      { template: 'stk-ruta', label: 'Señal' },
      { template: 'stk-soroche', label: 'Soroche' },
      { template: 'stk-alto', label: 'Octógono', texts: { Qué: 'ALTURA' } },
    ],
  },
] satisfies Project[];
