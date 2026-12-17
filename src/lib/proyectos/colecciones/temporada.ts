import type { Project } from '../proyecto';

export default [
  {
    id: 'temp-set-chocolatada', name: 'Chocolatada', occasion: 'Navidad', kind: 'set',
    about: 'La misma taza humeante en botón, imán, polo y tomatodo: para la chocolatada del barrio, del cole o de la familia.',
    pieces: [
      { template: 'temp-nav-boton-chocolatada', label: 'Botón' },
      { template: 'temp-nav-boton-chocolatada', label: 'Imán de recuerdo', on: 'square' },
      { template: 'temp-nav-polo-chocolatada', label: 'Polo de quien invita' },
      { template: 'temp-nav-tomatodo-chocolatada', label: 'Tomatodo' },
    ],
  },
  {
    id: 'temp-grupo-familia-navidad', name: 'Esferas de la familia', occasion: 'Navidad', kind: 'familia',
    about: 'Cada uno con su nombre dentro de una esfera navideña, en la espalda: la foto familiar del 24 se arma sola.',
    pieces: [
      { template: 'temp-nav-polo-esfera', label: 'Papá', on: 'polo:l:espalda', texts: { Nombre: 'Papá Mario' } },
      { template: 'temp-nav-polo-esfera', label: 'Mamá', texts: { Nombre: 'Marcela' } },
      { template: 'temp-nav-polo-esfera', label: 'Hijo', on: 'polo:n12:espalda' },
      { template: 'temp-nav-polo-esfera', label: 'Hija', on: 'polo:n8:espalda', texts: { Nombre: 'Ximena' }, colors: { '#f8f8f6': '#cfa449', '#cfa449': '#f8f8f6' } },
    ],
  },
  {
    id: 'temp-set-doce-uvas', name: 'Doce uvas', occasion: 'Año Nuevo', kind: 'set',
    about: 'La cábala de las 12 uvas en botón, imán, polo y tomatodo, con el mismo racimo y la misma letra.',
    pieces: [
      { template: 'temp-an-boton-uvas', label: 'Botón' },
      { template: 'temp-an-boton-uvas', label: 'Imán para la refri', on: 'square' },
      { template: 'temp-an-polo-uvas', label: 'Polo' },
      { template: 'temp-an-tomatodo-uvas', label: 'Tomatodo', on: 'tomatodo:q30:frente' },
    ],
  },
  {
    id: 'temp-pareja-misma-yo', name: 'Año nuevo, misma yo', occasion: 'Año Nuevo', kind: 'pareja',
    about: 'Uno promete «vida nueva», la otra responde «misma yo»: las flechas se apuntan entre sí en la foto de las 12.',
    pieces: [
      { template: 'temp-an-polo-vida-nueva', label: 'Va a la izquierda', on: 'polo:l:frente' },
      { template: 'temp-an-polo-misma-yo', label: 'Va a la derecha', on: 'polo:s:frente' },
    ],
  },
  {
    id: 'temp-set-hasta-los-huesos', name: 'Criollo hasta los huesos', occasion: 'Halloween y Canción Criolla', kind: 'set',
    about: 'Una calavera con sombrero de paja para el 31: sirve para el disfraz y para la jarana, en botón, imán, polo y tomatodo.',
    pieces: [
      { template: 'temp-hc-boton-huesos', label: 'Botón' },
      { template: 'temp-hc-boton-huesos', label: 'Imán', on: 'square' },
      { template: 'temp-hc-polo-huesos', label: 'Polo' },
      { template: 'temp-hc-tomatodo-huesos', label: 'Tomatodo', texts: { Título: 'CRIOLLO' } },
    ],
  },
  {
    id: 'temp-pareja-dulces-jarana', name: 'Dulces y jarana', occasion: 'Halloween y Canción Criolla', kind: 'pareja',
    about: 'El 31 en una frase partida: el peque vino por los dulces y papá (o mamá) vino por la jarana.',
    pieces: [
      { template: 'temp-hc-polo-dulces', label: 'Para el peque', on: 'polo:n8:frente' },
      { template: 'temp-hc-polo-jarana', label: 'Para papá o mamá', on: 'polo:l:frente' },
    ],
  },
  {
    id: 'temp-set-navidad-en-fotos', name: 'Navidad en familia', occasion: 'Navidad', kind: 'set',
    about: 'La foto de la familia entre hojas de acebo, un botón con la ciudad donde la pasan y las mejores fotos del año para la refri de los abuelos.',
    pieces: [
      { template: 'temporada-navidad-foto', label: 'Imán con su foto', on: 'square' },
      { template: 'nav-cusco-boton-foto', label: 'Botón de la ciudad' },
      { template: 'temp-foto-an-ocho', label: 'Imán del año', on: 'square' },
    ],
  },
] satisfies Project[];
