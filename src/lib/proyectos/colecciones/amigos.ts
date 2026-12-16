import type { Project } from '../proyecto';

// Grupos y parejas de amigos: un máster y, en cada pieza, solo el nombre, el apodo o el número.
export default [
  {
    id: 'ami-grupo-viaje', name: 'El viaje', occasion: 'Grupo de amigos', kind: 'familia',
    about: 'El mismo destino y el mismo plan en la espalda; cada uno lleva su cargo en el viaje.',
    pieces: [
      { template: 'ami-polo-viaje', label: 'La que maneja' },
      { template: 'ami-polo-viaje', label: 'El del parlante', on: 'polo:l:espalda', texts: { Quién: 'EL DEL PARLANTE' } },
      { template: 'ami-polo-viaje', label: 'La de las fotos', on: 'polo:s:espalda', texts: { Quién: 'LA DE LAS FOTOS' } },
      { template: 'ami-polo-viaje', label: 'El que llega tarde', on: 'polo:xl:espalda', texts: { Quién: 'EL QUE LLEGA TARDE' } },
    ],
  },
  {
    id: 'ami-grupo-lista', name: 'La lista', occasion: 'Grupo de amigos', kind: 'familia',
    about: 'Todos los nombres en todos los polos, y abajo, entre paréntesis, quién es cada uno.',
    pieces: [
      { template: 'ami-polo-lista', label: 'Allison', on: 'polo:s:frente' },
      { template: 'ami-polo-lista', label: 'Piero', on: 'polo:l:frente', texts: { Quién: '(yo soy Piero)' } },
      { template: 'ami-polo-lista', label: 'Kenneth', texts: { Quién: '(yo soy Kenneth)' } },
      { template: 'ami-polo-lista', label: 'Diego', on: 'polo:l:frente', texts: { Quién: '(yo soy Diego)' } },
    ],
  },
  {
    id: 'ami-grupo-pichanga', name: 'Pichanga de los jueves', occasion: 'Grupo de amigos', kind: 'familia',
    about: 'La camiseta del equipo: cambia el apodo y el número, lo demás es de todos.',
    pieces: [
      { template: 'ami-polo-pichanga', label: 'El Tanque', on: 'polo:l:espalda' },
      { template: 'ami-polo-pichanga', label: 'Amaru', texts: { Apodo: 'AMARU', Número: '10' } },
      { template: 'ami-polo-pichanga', label: 'La Muralla', on: 'polo:xl:espalda', texts: { Apodo: 'LA MURALLA', Número: '1' } },
      { template: 'ami-polo-pichanga', label: 'Profe', on: 'polo:l:espalda', texts: { Apodo: 'PROFE', Número: '5' } },
    ],
  },
  {
    id: 'ami-grupo-apodos', name: 'Cada uno con su apodo', occasion: 'Grupo de amigos', kind: 'familia',
    about: 'Un botón por persona, cada uno de un color, con lo que siempre le toca hacer.',
    pieces: [
      { template: 'ami-boton-apodo', label: 'La que maneja' },
      { template: 'ami-boton-apodo', label: 'El que debe', texts: { Apodo: 'EL QUE\nDEBE' }, colors: { '#c3242f': '#1f3b6e' } },
      { template: 'ami-boton-apodo', label: 'La que organiza', texts: { Apodo: 'LA QUE\nORGANIZA' }, colors: { '#c3242f': '#1d4d3a' } },
      { template: 'ami-boton-apodo', label: 'Ya estoy llegando', texts: { Apodo: 'YA ESTOY\nLLEGANDO' }, colors: { '#c3242f': '#d9601a' } },
    ],
  },
  {
    id: 'ami-grupo-cargos', name: 'La foto de cada uno', occasion: 'Grupo de amigos', kind: 'familia',
    about: 'Las mismas dos tintas para todos: cada uno pone su foto y su cargo.',
    pieces: [
      { template: 'ami-foto-rol', label: 'La de las fotos' },
      { template: 'ami-foto-rol', label: 'El del parlante', texts: { Quién: 'EL DEL PARLANTE' } },
      { template: 'ami-foto-rol', label: 'La que maneja', texts: { Quién: 'LA QUE MANEJA' } },
      { template: 'ami-foto-rol', label: 'El chef', texts: { Quién: 'EL DE LA PARRILLA' } },
    ],
  },
  {
    id: 'ami-grupo-caminata', name: 'Caminata del domingo', occasion: 'Grupo de amigos', kind: 'familia',
    about: 'Un tomatodo por persona con su nombre a lo largo: nadie toma del que no es.',
    pieces: [
      { template: 'ami-tomatodo-caminata', label: 'Ximena' },
      { template: 'ami-tomatodo-caminata', label: 'Alejandro', texts: { Nombre: 'ALEJANDRO' } },
      { template: 'ami-tomatodo-caminata', label: 'Maurizio', on: 'tomatodo:q30:frente', texts: { Nombre: 'MAURIZIO' } },
      { template: 'ami-tomatodo-caminata', label: 'Remy', texts: { Nombre: 'REMY' } },
    ],
  },
  {
    id: 'ami-grupo-gorras', name: 'Gorras del grupo', occasion: 'Grupo de amigos', kind: 'familia',
    about: 'El nombre del grupo adelante y, debajo, el de cada uno.',
    pieces: [
      { template: 'ami-gorro-siempre', label: 'Allison' },
      { template: 'ami-gorro-siempre', label: 'Mario', texts: { Nombre: 'MARIO' } },
      { template: 'ami-gorro-siempre', label: 'Eduardo', on: 'gorro:trucker:frente', texts: { Nombre: 'EDUARDO' } },
    ],
  },
  {
    id: 'ami-grupo-despedida', name: 'Despedida de soltera', occasion: 'Grupo de amigos', kind: 'familia',
    about: 'Todas anuncian la boda y cada una confiesa su parte en la historia.',
    pieces: [
      { template: 'ami-polo-despedida', label: 'La novia', texts: { Quién: 'y Andrea soy yo' } },
      { template: 'ami-polo-despedida', label: 'La que los presentó', on: 'polo:s:frente' },
      { template: 'ami-polo-despedida', label: 'La que ya sabía', texts: { Quién: 'y yo ya sabía' } },
      { template: 'ami-polo-despedida', label: 'La hermana', on: 'polo:l:frente', texts: { Quién: 'y yo me quedo con su cuarto' } },
    ],
  },
  {
    id: 'ami-pareja-mejores', name: 'Mejores amigas', occasion: 'Grupo de amigos', kind: 'pareja',
    about: 'Una propone y la otra dice que sí. El año es de las dos.',
    pieces: [
      { template: 'ami-polo-mejores', label: 'La que propone' },
      { template: 'ami-polo-mejores', label: 'La que dice que sí', on: 'polo:s:frente', texts: { Quién: 'LA QUE LE\nHACE CASO' } },
    ],
  },
  {
    id: 'ami-grupo-secreto', name: 'Amigo secreto', occasion: 'Navidad', kind: 'familia',
    about: 'Un botón por participante para el intercambio: se entrega con el regalo y ahí se sabe.',
    pieces: [
      { template: 'temp-nav-boton-secreto', label: 'Ximena' },
      { template: 'temp-nav-boton-secreto', label: 'Henry', texts: { Nombre: 'HENRY' } },
      { template: 'temp-nav-boton-secreto', label: 'Christian', texts: { Nombre: 'CHRISTIAN' } },
      { template: 'temp-nav-boton-secreto', label: 'Miguel', texts: { Nombre: 'MIGUEL' } },
    ],
  },
  {
    id: 'ami-grupo-octogonos', name: 'Advertencia del grupo', occasion: 'Grupo de amigos', kind: 'familia',
    about: 'El octógono de los envases, pero con lo que cada uno trae en exceso.',
    pieces: [
      { template: 'reacciones-octogono', label: 'Drama' },
      { template: 'reacciones-octogono', label: 'Chisme', texts: { Qué: 'CHISME' } },
      { template: 'reacciones-octogono', label: 'Sueño', texts: { Qué: 'SUEÑO' } },
      { template: 'reacciones-octogono', label: 'Cafeína', texts: { Qué: 'CAFEÍNA' } },
    ],
  },
] satisfies Project[];
