import type { Project } from '../proyecto';

// Chistes internos para el equipo de sistemas.
export default [
  {
    id: 'pro-grupo-produccion', name: 'Producción se cayó', occasion: 'Programadores', kind: 'familia',
    about: 'La misma noticia en todas las espaldas y, debajo, la versión de cada uno.',
    pieces: [
      { template: 'pro-polo-produccion', label: 'Yo no fui' },
      { template: 'pro-polo-produccion', label: 'Fui yo', on: 'polo:l:espalda', texts: { Quién: 'fui yo' } },
      { template: 'pro-polo-produccion', label: 'Fue la caché', on: 'polo:s:espalda', texts: { Quién: 'fue la caché' } },
      { template: 'pro-polo-produccion', label: 'El practicante', on: 'polo:l:espalda', texts: { Quién: 'soy practicante' } },
    ],
  },
  {
    id: 'pro-pareja-llaves', name: 'Abre y cierra', occasion: 'Programadores', kind: 'pareja',
    about: 'Una llave abre y la otra cierra: por separado no compilan.',
    pieces: [
      { template: 'pro-polo-llave', label: 'Abre' },
      { template: 'pro-polo-llave', label: 'Cierra', on: 'polo:l:frente', texts: { Llave: '}', Nombre: '// rodrigo' } },
    ],
  },
  {
    id: 'pro-set-escritorio', name: 'El escritorio', occasion: 'Programadores', kind: 'set',
    about: 'Dos botones para la mochila y el tomatodo que se llena solo si está vacío.',
    pieces: [
      { template: 'pro-boton-maquina', label: 'Botón' },
      { template: 'pro-boton-viernes', label: 'Botón del viernes' },
      { template: 'pro-tomatodo-llenar', label: 'Tomatodo' },
    ],
  },
] satisfies Project[];
