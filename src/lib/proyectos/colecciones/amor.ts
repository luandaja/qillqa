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
    about: 'Dos imanes cuadrados con media naranja cortada al ras: pegados en la refri, se completan la naranja y la frase.',
    pieces: [
      { template: 'amor-sv-boton-media-izq', label: 'Imán izquierdo' },
      { template: 'amor-sv-boton-media-der', label: 'Imán derecho' },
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
    about: 'La discusión eterna en dos polos: «te quiero más» / «y yo mucho más».',
    pieces: [
      { template: 'amor-sv-polo-mas', label: 'Él' },
      { template: 'amor-sv-polo-mas', label: 'Ella', on: 'polo:s:frente', texts: { Frase: 'Y YO MUCHO' } },
    ],
  },
  {
    id: 'amor-sv-par-juntos', name: 'Encajamos', occasion: 'San Valentín', kind: 'pareja',
    about: 'Dos piezas de rompecabezas: el corazón de una tiene la forma del hueco de la otra. Cada polo se entiende solo y, lado a lado, se ve que encajan.',
    pieces: [
      { template: 'amor-sv-polo-mitad-izq', label: 'Va a la izquierda' },
      { template: 'amor-sv-polo-mitad-der', label: 'Va a la derecha' },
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
      { template: 'amor-boda-tomatodo-esposa', label: 'Él', texts: { Palabra: 'Esposo' } },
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
  {
    id: 'amor-boda-set-fotos', name: 'Nuestra boda en fotos', occasion: 'Boda', kind: 'set',
    about: 'Un imán para avisar la fecha, un botón con arco de flores para el gran día y el pasaje a la luna de miel: la historia completa en tres fotos.',
    pieces: [
      { template: 'amor-foto-reserva-fecha', label: 'Imán para invitar', on: 'square' },
      { template: 'amor-foto-arco-boda', label: 'Botón del día' },
      { template: 'amor-foto-luna-de-miel', label: 'Imán de la luna de miel', on: 'square' },
    ],
  },
  {
    id: 'amor-sv-par-lugar', name: 'Mi lugar favorito eres tú', occasion: 'San Valentín', kind: 'pareja',
    about: 'Dos polos con polaroid: cada uno lleva la foto del otro, y la segunda responde a la primera.',
    pieces: [
      { template: 'amor-foto-polo-lugar', label: 'Con la foto de ella' },
      { template: 'amor-foto-polo-lugar', label: 'Con la foto de él', on: 'polo:s:frente', texts: { Frase: 'y tú eres el mío' } },
    ],
  },
  {
    id: 'amor-madre-set-portada', name: 'Mamá de portada', occasion: 'Día de la Madre', kind: 'set',
    about: 'Mamá en la revista, las tres generaciones en el botón y un ramo que no se marchita en su tomatodo.',
    pieces: [
      { template: 'amor-foto-revista-mama', label: 'Imán', on: 'square' },
      { template: 'amor-foto-generaciones', label: 'Botón' },
      { template: 'amor-vec-tomatodo-ramo', label: 'Tomatodo' },
    ],
  },
] satisfies Project[];
