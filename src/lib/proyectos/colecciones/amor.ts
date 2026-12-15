import type { Project } from '../proyecto';

export default [
  {
    id: 'amor-sv-set-correo', name: 'Correo del amor', occasion: 'San Valentín', kind: 'set',
    about: 'La misma estampilla en botón, imán y tomatodo: un regalo que llega «por correo».',
    pieces: [
      { template: 'amor-sv-boton-correo', label: 'Botón' },
      { template: 'amor-sv-boton-correo', label: 'Imán', on: 'square' },
      { template: 'amor-sv-tomatodo-correo', label: 'Tomatodo' },
    ],
  },
  {
    id: 'amor-sv-par-media', name: 'Mi media naranja', occasion: 'San Valentín', kind: 'pareja',
    about: 'Cada uno lleva media naranja: juntos, la naranja completa y la frase entera.',
    pieces: [
      { template: 'amor-sv-boton-media-izq', label: 'Para ti' },
      { template: 'amor-sv-boton-media-der', label: 'Para mí' },
    ],
  },
  {
    id: 'amor-sv-par-llave', name: 'Llave y candado', occasion: 'San Valentín', kind: 'pareja',
    about: 'Ella lleva el candado, él la llave (o al revés): uno abre al otro.',
    pieces: [
      { template: 'amor-sv-pecho-candado', label: 'Candado', on: 'polo:s:pecho' },
      { template: 'amor-sv-pecho-llave', label: 'Llave' },
    ],
  },
  {
    id: 'amor-sv-par-mas', name: 'Te quiero más', occasion: 'San Valentín', kind: 'pareja',
    about: 'La discusión eterna en dos polos: «te quiero más» / «yo te quiero mucho más».',
    pieces: [
      { template: 'amor-sv-polo-mas', label: 'Él' },
      { template: 'amor-sv-polo-mas', label: 'Ella', on: 'polo:s:frente', texts: { Frase: 'YO TE QUIERO', Palabra: 'mucho más' } },
    ],
  },
  {
    id: 'amor-sv-par-juntos', name: 'Juntos', occasion: 'San Valentín', kind: 'pareja',
    about: 'Medio corazón y media palabra en cada polo: parados lado a lado dicen JUNTOS.',
    pieces: [
      { template: 'amor-sv-polo-mitad-izq', label: 'Izquierda' },
      { template: 'amor-sv-polo-mitad-der', label: 'Derecha', on: 'polo:s:frente' },
    ],
  },
  {
    id: 'amor-boda-set-monograma', name: 'Monograma de boda', occasion: 'Boda', kind: 'set',
    about: 'Iniciales y laurel para el recuerdo: botón, imán de refri y polo de los novios.',
    pieces: [
      { template: 'amor-boda-boton-monograma', label: 'Botón' },
      { template: 'amor-boda-boton-monograma', label: 'Imán (recuerdo)', on: 'square' },
      { template: 'amor-boda-pecho-monograma', label: 'Polo' },
    ],
  },
  {
    id: 'amor-boda-par-tecasas', name: '¿Te casas conmigo?', occasion: 'Boda', kind: 'pareja',
    about: 'La pregunta en un polo y la respuesta en el otro.',
    pieces: [
      { template: 'amor-boda-polo-tecasas', label: 'La pregunta' },
      { template: 'amor-boda-polo-tecasas', label: 'La respuesta', on: 'polo:s:frente', texts: { Pregunta: '¡OBVIO', Palabra: 'que sí!' } },
    ],
  },
  {
    id: 'amor-boda-par-esposos', name: 'Esposa y esposo', occasion: 'Boda', kind: 'pareja',
    about: 'Dos tomatodos con los mismos aros: uno dice esposa y el otro esposo.',
    pieces: [
      { template: 'amor-boda-tomatodo-esposa', label: 'Ella' },
      { template: 'amor-boda-tomatodo-esposa', label: 'Él', texts: { Palabra: 'Esposo' }, colors: { '#161616': '#1f2b4d' } },
    ],
  },
  {
    id: 'amor-boda-par-recien', name: 'Recién casados', occasion: 'Boda', kind: 'pareja',
    about: 'Gorras para la luna de miel: recién casada y recién casado.',
    pieces: [
      { template: 'amor-boda-gorro-recien', label: 'Ella' },
      { template: 'amor-boda-gorro-recien', label: 'Él', texts: { Palabra: 'casado' } },
    ],
  },
  {
    id: 'amor-madre-set-cantuta', name: 'Cantuta para mamá', occasion: 'Día de la Madre', kind: 'set',
    about: 'La flor nacional en botón, imán y polo: el regalo completo para mamá.',
    pieces: [
      { template: 'amor-madre-boton-cantuta', label: 'Botón' },
      { template: 'amor-madre-boton-cantuta', label: 'Imán', on: 'square' },
      { template: 'amor-madre-pecho-cantuta', label: 'Polo' },
    ],
  },
  {
    id: 'amor-madre-set-jefa', name: 'La jefa', occasion: 'Día de la Madre', kind: 'set',
    about: 'Corona y letra slab en botón, gorra y tomatodo: para la que manda en casa.',
    pieces: [
      { template: 'amor-madre-boton-jefa', label: 'Botón' },
      { template: 'amor-madre-gorro-jefa', label: 'Gorra' },
      { template: 'amor-madre-tomatodo-jefa', label: 'Tomatodo' },
    ],
  },
  {
    id: 'amor-madre-par-original', name: 'La original y la copia', occasion: 'Día de la Madre', kind: 'pareja',
    about: 'Mamá lleva el sello «original» y la hija (o hijo) el de «copia».',
    pieces: [
      { template: 'amor-madre-polo-original', label: 'Mamá' },
      { template: 'amor-madre-polo-original', label: 'Hija', on: 'polo:n8:frente', texts: { Sello: 'COPIA', Firma: 'Hija' } },
    ],
  },
] satisfies Project[];
