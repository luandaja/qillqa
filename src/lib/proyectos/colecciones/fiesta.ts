import type { Project } from '../proyecto';

export default [
  {
    id: 'fiesta-set-mi-numero', name: 'Mi número', occasion: 'Cumpleaños', kind: 'set',
    about: 'El número del cumpleañero en grande, con su nombre: botón, imán de recuerdo, polo y tomatodo con el mismo arte.',
    pieces: [
      { template: 'fiesta-boton-edad', label: 'Botón' },
      { template: 'fiesta-boton-edad', label: 'Imán de recuerdo', on: 'square' },
      { template: 'fiesta-polo-edad', label: 'Polo del cumpleañero', on: 'polo:n8:frente' },
      { template: 'fiesta-tomatodo-edad', label: 'Tomatodo', on: 'tomatodo:q30:frente' },
    ],
  },
  {
    id: 'fiesta-grupo-familia', name: 'La familia del cumpleañero', occasion: 'Cumpleaños', kind: 'familia',
    about: 'Toda la familia con el mismo gorrito de fiesta; solo cambia quién es cada uno.',
    pieces: [
      { template: 'fiesta-polo-familia', label: 'Mamá' },
      { template: 'fiesta-polo-familia', label: 'Papá', on: 'polo:l:frente', texts: { Quién: 'PAPÁ' } },
      { template: 'fiesta-polo-familia', label: 'Hermana', on: 'polo:n12:frente', texts: { Quién: 'HERMANA' } },
      { template: 'fiesta-polo-familia', label: 'Abuela', on: 'polo:s:frente', texts: { Quién: 'ABUELA' } },
    ],
  },
  {
    id: 'fiesta-set-cargando', name: 'Cargando bebé', occasion: 'Baby shower', kind: 'set',
    about: 'La barra de carga para la futura mamá: polo, botón y un imán de recuerdo para los invitados.',
    pieces: [
      { template: 'fiesta-polo-cargando', label: 'Polo de mamá' },
      { template: 'fiesta-boton-cargando', label: 'Botón' },
      { template: 'fiesta-boton-cargando', label: 'Imán de recuerdo', on: 'square' },
    ],
  },
  {
    id: 'fiesta-pareja-cargando', name: 'Mamá y papá cargando', occasion: 'Baby shower', kind: 'pareja',
    about: 'La misma barra, dos colores: los dos se están cargando para lo que viene.',
    pieces: [
      { template: 'fiesta-polo-cargando', label: 'Mamá', on: 'polo:s:frente' },
      { template: 'fiesta-polo-cargando', label: 'Papá', on: 'polo:l:frente', texts: { Quién: 'PAPÁ', Estado: 'CARGANDO 80%' }, colors: { '#ef8fb1': '#ea7b2e' } },
    ],
  },
  {
    id: 'fiesta-grupo-team', name: 'Team niña vs. Team niño', occasion: 'Baby shower', kind: 'familia',
    about: 'Para la revelación: cada invitado elige su equipo y se lleva su botón o su polo.',
    pieces: [
      { template: 'fiesta-boton-team', label: 'Botón Team niña' },
      { template: 'fiesta-boton-team', label: 'Botón Team niño', texts: { Equipo: 'NIÑO' }, colors: { '#f8c9d6': '#bfdcf2', '#b8285e': '#1f4f8f' } },
      { template: 'fiesta-polo-pecho-team', label: 'Polo Team niña' },
      { template: 'fiesta-polo-pecho-team', label: 'Polo Team niño', on: 'polo:l:pecho', texts: { Equipo: 'NIÑO' }, colors: { '#ef8fb1': '#2763b3', '#1f2b4d': '#ea7b2e' } },
    ],
  },
  {
    id: 'fiesta-set-escudo-promo', name: 'Escudo de promo', occasion: 'Graduación', kind: 'set',
    about: 'El mismo escudo con birrete y año en el botón, el imán y el pecho del polo.',
    pieces: [
      { template: 'fiesta-boton-promo', label: 'Botón' },
      { template: 'fiesta-boton-promo', label: 'Imán', on: 'square' },
      { template: 'fiesta-polo-pecho-promo', label: 'Polo (pecho)' },
    ],
  },
  {
    id: 'fiesta-grupo-promo', name: 'La promo completa', occasion: 'Graduación', kind: 'familia',
    about: 'El polo de promoción: misma espalda para todos, cada uno con su nombre y su número.',
    pieces: [
      { template: 'fiesta-polo-promo', label: 'Andrea', on: 'polo:s:espalda' },
      { template: 'fiesta-polo-promo', label: 'Diego', on: 'polo:l:espalda', texts: { Nombre: 'DIEGO', Número: '10' } },
      { template: 'fiesta-polo-promo', label: 'Valentina', texts: { Nombre: 'VALENTINA', Número: '7' } },
      { template: 'fiesta-polo-promo', label: 'Maximiliano', on: 'polo:xl:espalda', texts: { Nombre: 'MAXIMILIANO', Número: '23' } },
    ],
  },
  {
    id: 'fiesta-set-mision', name: 'Misión cumpleaños', occasion: 'Cumpleaños', kind: 'set',
    about: 'La cara del cumpleañero dentro del casco, en su polo, en el botón de los invitados y en el imán de recuerdo.',
    pieces: [
      { template: 'fiesta-foto-polo-astronauta', label: 'Polo del cumpleañero', on: 'polo:n8:frente' },
      { template: 'fiesta-foto-astronauta', label: 'Botón para los invitados', qty: 6 },
      { template: 'fiesta-foto-astronauta', label: 'Imán de recuerdo', on: 'square' },
    ],
  },
  {
    id: 'fiesta-set-camino-promo', name: 'De inicial a la promo', occasion: 'Graduación', kind: 'set',
    about: 'La foto de inicial junto a la de hoy, el premio del anuario y el escudo de la facultad.',
    pieces: [
      { template: 'fiesta-foto-inicial', label: 'Imán para la familia', on: 'square' },
      { template: 'fiesta-foto-anuario', label: 'Botón del anuario' },
      { template: 'fiesta-vec-escudo-grad', label: 'Botón con escudo' },
    ],
  },
] satisfies Project[];
