import type { Project } from '../proyecto';

const curso = (Signo: string, Curso: string, fondo?: string, tinta?: string) =>
  ({ template: 'cla-stk-curso', label: Curso, texts: { Signo, Curso }, ...(fondo ? { colors: { '#f4c430': fondo, ...(tinta ? { '#1d2a4d': tinta } : {}) } } : {}) });

// Sets de etiquetas: lo que se pega en la maleta, el cuaderno, el paquete o el tomatodo.
export default [
  {
    id: 'via-maleta', name: 'Maleta viajada', occasion: 'Viajes', kind: 'set',
    about: 'Tres etiquetas de hotel antiguo para la maleta o la laptop. Cambia el lugar por donde sí dormiste.',
    pieces: [{ template: 'via-stk-sello', label: 'Cusco' }, { template: 'via-stk-ovalo', label: 'Písac' }, { template: 'via-stk-nevado', label: 'Ausangate' }],
  },
  {
    id: 'via-caminata', name: 'Subimos juntos', occasion: 'Viajes', kind: 'set',
    about: 'Para el grupo de la caminata: la ruta en la espalda, la altura en el gorro y la cumbre en el tomatodo.',
    pieces: [{ template: 'via-polo-alturas', label: 'Espalda' }, { template: 'via-gorro-sol', label: 'Gorro' }, { template: 'via-tomatodo-cumbre', label: 'Tomatodo' }],
  },
  {
    id: 'cus-quechua', name: 'Diccionario de bolsillo', occasion: 'Día del Cusco', kind: 'set',
    about: 'Lo que sale solo cuando hace frío, duele o algo se ve feo. Los stickers se cortan por el contorno.',
    pieces: [
      { template: 'cus-stk-alalau', label: 'Alalau' },
      { template: 'cus-stk-alalau', label: 'Achachau', texts: { Palabra: '¡ACHACHAU!', Significado: '(quechua) ay, qué dolor' }, colors: { '#cfe9f7': '#ffd0c2', '#1b3f8b': '#b3262a' } },
      { template: 'cus-stk-alalau', label: 'Atatau', texts: { Palabra: '¡ATATAU!', Significado: '(quechua) qué feo' }, colors: { '#cfe9f7': '#e4f2a8', '#1b3f8b': '#1f5a3c' } },
      { template: 'cus-gorro-alalau', label: 'Gorro' },
    ],
  },
  {
    id: 'com-mercado', name: 'De mi caserita', occasion: 'Comida', kind: 'familia',
    about: 'Cuatro productos del mercado como cajitas de fósforos. Van bien de imanes para la refri.',
    pieces: [{ template: 'com-boton-choclo', label: 'Choclo' }, { template: 'com-boton-rocoto', label: 'Rocoto' }, { template: 'com-boton-papa', label: 'Papa' }, { template: 'com-boton-granadilla', label: 'Granadilla' }],
  },
  {
    id: 'neg-pedidos', name: 'Para tus pedidos', occasion: 'Tu negocio', kind: 'set',
    about: 'Lo que lleva un paquete bien entregado: etiqueta del producto, aviso para el reparto y las gracias.',
    pieces: [{ template: 'neg-stk-frasco', label: 'Producto' }, { template: 'neg-stk-fragil', label: 'Envío' }, { template: 'neg-stk-gracias', label: 'Gracias' }],
  },
  {
    id: 'cla-utiles', name: 'Útiles marcados', occasion: 'Vuelta a clases', kind: 'set',
    about: 'Un signo por curso para encontrar el cuaderno sin leer, y el nombre en el tomatodo.',
    pieces: [
      curso('÷', 'Matemática'), curso('¿?', 'Comunicación', '#e8506a', '#ffffff'),
      curso('H2O', 'Ciencia', '#2f8f6b', '#ffffff'), curso('¡Hi!', 'Inglés', '#8fc7ea'),
      { template: 'cla-tomatodo-nombre', label: 'Tomatodo' },
    ],
  },
  {
    id: 'bau-recuerdos', name: 'Recuerdos del bautizo', occasion: 'Bautizo y comunión', kind: 'set',
    about: 'El botón para la familia y el sticker para cerrar la bolsita de recuerdo, con el mismo nombre.',
    pieces: [{ template: 'bau-boton-agua', label: 'Botón' }, { template: 'bau-stk-arco', label: 'Bolsita', texts: { Nombre: 'Micaela' }, colors: { '#5f6f45': '#1f4454', '#f4f0e0': '#eaf1f3' } }],
  },
  {
    id: 'dep-club', name: 'El club completo', occasion: 'Deportes', kind: 'set',
    about: 'Escudo para el pecho y el mismo en sticker para el tomatodo o el auto del que siempre llega tarde.',
    pieces: [{ template: 'dep-polo-escudo', label: 'Pecho' }, { template: 'dep-stk-escudo', label: 'Sticker' }],
  },
] satisfies Project[];
