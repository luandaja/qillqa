import type { Project } from '../proyecto';

// Fiestas del Cusco: cada cuadrilla, comparsa o familia comparte el máster y cambia el nombre o el cargo.
export default [
  {
    id: 'com-grupo-comadres', name: 'Las comadres', occasion: 'Compadres y comadres', kind: 'familia',
    about: 'El mismo polo para todas y el nombre de cada una, para el jueves de comadres.',
    pieces: [
      { template: 'com-polo-comadre', label: 'Marcela' },
      { template: 'com-polo-comadre', label: 'Pierina', on: 'polo:s:frente', texts: { Nombre: 'PIERINA' } },
      { template: 'com-polo-comadre', label: 'Ana', on: 'polo:l:frente', texts: { Nombre: 'ANA' } },
      { template: 'com-polo-comadre', label: 'Carla', on: 'polo:xl:frente', texts: { Nombre: 'CARLA' } },
    ],
  },
  {
    id: 'com-pareja-padrinos', name: 'Compadre y comadre', occasion: 'Compadres y comadres', kind: 'pareja',
    about: 'Para los padrinos: el nombre del ahijado es el mismo, cambia quién lo cuida.',
    pieces: [
      { template: 'com-boton-compadre', label: 'El compadre' },
      { template: 'com-boton-compadre', label: 'La comadre', texts: { Palabra: 'comadre', Frase: 'su madrina, para lo que sea' }, colors: { '#1f3b6e': '#b3202a' } },
    ],
  },
  {
    id: 'car-pareja-yunza', name: 'La pareja de la yunza', occasion: 'Carnaval', kind: 'pareja',
    about: 'Quien tumba el árbol organiza la próxima: uno lo acepta y el otro ya está metido.',
    pieces: [
      { template: 'car-polo-yunza', label: 'Quien la tumbó', on: 'polo:l:espalda' },
      { template: 'car-polo-yunza', label: 'Quien lo acompañaba', on: 'polo:s:espalda', texts: { Frase: 'YO SOLO\nBAILABA', Remate: 'y también me toca' } },
    ],
  },
  {
    id: 'cru-grupo-mayordomos', name: 'Familia mayordoma', occasion: 'Cruz Velacuy', kind: 'familia',
    about: 'La espalda de la familia que pasa el cargo, con lo que le toca a cada uno.',
    pieces: [
      { template: 'cru-polo-mayordomos', label: 'La del ponche' },
      { template: 'cru-polo-mayordomos', label: 'El de los cohetes', on: 'polo:l:espalda', texts: { Quién: 'el de los cohetes' } },
      { template: 'cru-polo-mayordomos', label: 'La de las flores', on: 'polo:s:espalda', texts: { Quién: 'la de las flores' } },
      { template: 'cru-polo-mayordomos', label: 'El de la banda', on: 'polo:xl:espalda', texts: { Quién: 'el de la banda' } },
    ],
  },
  {
    id: 'cor-grupo-cuadrilla', name: 'La cuadrilla', occasion: 'Corpus Christi', kind: 'familia',
    about: 'Para los cargadores: la imagen y el año van en todos, el nombre es de cada uno.',
    pieces: [
      { template: 'cor-polo-cuadrilla', label: 'Raúl', on: 'polo:l:espalda' },
      { template: 'cor-polo-cuadrilla', label: 'Eduardo', on: 'polo:xl:espalda', texts: { Nombre: 'Eduardo' } },
      { template: 'cor-polo-cuadrilla', label: 'Christian', on: 'polo:l:espalda', texts: { Nombre: 'Christian' } },
      { template: 'cor-polo-cuadrilla', label: 'Miguel', texts: { Nombre: 'Miguel' } },
    ],
  },
  {
    id: 'cor-set-chiriuchu', name: 'Vine por el chiriuchu', occasion: 'Corpus Christi', kind: 'set',
    about: 'El plato entero, en lista, en el polo; el botón para la Entrada y el imán con la foto del día.',
    pieces: [
      { template: 'cor-polo-chiriuchu', label: 'Polo' },
      { template: 'cor-boton-chiriuchu', label: 'Botón' },
      { template: 'cor-foto-entrada', label: 'Imán con la foto', on: 'square' },
    ],
  },
  {
    id: 'vir-grupo-danza', name: 'La danza de Paucartambo', occasion: 'Virgen del Carmen', kind: 'familia',
    about: 'El polo de la comparsa: escribe tu danza una vez y cambia el nombre de cada danzante.',
    pieces: [
      { template: 'vir-polo-danza', label: 'Allison', on: 'polo:s:espalda' },
      { template: 'vir-polo-danza', label: 'Kenneth', on: 'polo:l:espalda', texts: { Nombre: 'Kenneth' } },
      { template: 'vir-polo-danza', label: 'Ximena', texts: { Nombre: 'Ximena' } },
      { template: 'vir-polo-danza', label: 'El caporal', on: 'polo:xl:espalda', texts: { Nombre: 'el caporal' } },
    ],
  },
  {
    id: 'san-pareja-panes', name: 'Wawa y caballo', occasion: 'Todos los Santos', kind: 'pareja',
    about: 'Los dos panes del primero de noviembre: cada quien se pide el suyo.',
    pieces: [
      { template: 'san-boton-wawa', label: 'La wawa' },
      { template: 'san-boton-wawa', label: 'El caballo', texts: { Pan: 'EL CABALLO' }, colors: { '#f0b93a': '#e9b9c4' } },
    ],
  },
] satisfies Project[];
