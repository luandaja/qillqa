import type { Project } from '../proyecto';

export default [
  {
    id: 'peru-set-inti-raymi', name: 'Inti Raymi', occasion: 'Día del Cusco', kind: 'set',
    about: 'El mismo sol con rostro en el polo, el tomatodo, el botón y el imán: todo dorado para el 24 de junio.',
    pieces: [
      { template: 'peru-cusco-polo-inti', label: 'Polo' },
      { template: 'peru-cusco-tomatodo-sol', label: 'Tomatodo' },
      { template: 'peru-cusco-boton-inti', label: 'Botón' },
      { template: 'peru-cusco-boton-inti', label: 'Imán', on: 'square' },
    ],
  },
  {
    id: 'peru-pareja-inti-killa', name: 'Inti y Killa', occasion: 'Día del Cusco', kind: 'pareja',
    about: 'Sol y luna: la dualidad andina (yanantin) en dos polos que se completan.',
    pieces: [
      { template: 'peru-cusco-pecho-inti', label: 'Inti' },
      { template: 'peru-cusco-pecho-killa', label: 'Killa', on: 'polo:s:pecho' },
    ],
  },
  {
    id: 'peru-set-rojo-blanco', name: 'Rojo y blanco', occasion: 'Fiestas Patrias', kind: 'set',
    about: 'La escarapela en botón, polo, tomatodo y gorra: el mismo rojo para todo el 28.',
    pieces: [
      { template: 'peru-fp-boton-escarapela', label: 'Botón' },
      { template: 'peru-fp-pecho-escarapela', label: 'Polo' },
      { template: 'peru-fp-tomatodo-escarapela', label: 'Tomatodo' },
      { template: 'peru-fp-gorro-1821', label: 'Gorra' },
    ],
  },
  {
    id: 'peru-grupo-desfile', name: 'La familia al desfile', occasion: 'Fiestas Patrias', kind: 'familia',
    about: 'Un tomatodo con escarapela para cada uno, con su nombre: nadie confunde el suyo en el desfile.',
    pieces: [
      { template: 'peru-fp-tomatodo-escarapela', label: 'Papá', texts: { Nombre: 'Papá' } },
      { template: 'peru-fp-tomatodo-escarapela', label: 'Mamá', on: 'tomatodo:q30:frente', texts: { Nombre: 'Mamá' } },
      { template: 'peru-fp-tomatodo-escarapela', label: 'Mateo', on: 'tomatodo:ice:frente', texts: { Nombre: 'Mateo' }, colors: { '#161616': '#1f2b4d' } },
      { template: 'peru-fp-tomatodo-escarapela', label: 'Lucía', on: 'tomatodo:recto:frente', texts: { Nombre: 'Lucía' } },
    ],
  },
  {
    id: 'peru-set-taxista', name: 'El taxista', occasion: 'Para el auto', kind: 'set',
    about: 'El número en el parachoques y el nombre en su tomatodo: el mismo trazo para el auto y la chamba.',
    pieces: [
      { template: 'peru-auto-parachoques-taxi', label: 'Parachoques' },
      { template: 'peru-auto-tomatodo-volante', label: 'Tomatodo' },
    ],
  },
] satisfies Project[];
