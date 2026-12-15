import type { Project } from '../proyecto';

export default [
  {
    id: 'fam-set-parrillero', name: 'Maestro parrillero', occasion: 'Día del Padre', kind: 'set',
    about: 'La llama con espátula y tenedor en botón, imán, polo y tomatodo: el kit del rey de la parrilla dominguera.',
    pieces: [
      { template: 'fam-boton-parrilla', label: 'Botón' },
      { template: 'fam-boton-parrilla', label: 'Imán de refri', on: 'square' },
      { template: 'fam-polo-parrilla', label: 'Polo', on: 'polo:l:frente' },
      { template: 'fam-tomatodo-parrilla', label: 'Tomatodo' },
    ],
  },
  {
    id: 'fam-pareja-jefe', name: 'El jefe y el que manda', occasion: 'Día del Padre', kind: 'pareja',
    about: 'Papá dice que es el jefe; su hijo o hija le responde, con corona torcida y letra a mano.',
    pieces: [
      { template: 'fam-polo-jefe', label: 'Para papá', on: 'polo:l:frente' },
      { template: 'fam-polo-manda', label: 'Para el peque', on: 'polo:n8:frente' },
    ],
  },
  {
    id: 'fam-pareja-tayta', name: 'Tayta y wawa', occasion: 'Día del Padre', kind: 'pareja',
    about: 'El mismo Inti en el pecho: con bigote para el tayta, con chupón y rulito para su wawa.',
    pieces: [
      { template: 'fam-polo-tayta', label: 'Tayta' },
      { template: 'fam-polo-wawa', label: 'Wawa', on: 'polo:n8:pecho' },
      { template: 'fam-boton-tayta', label: 'Botón para el día' },
    ],
  },
  {
    id: 'fam-set-perro', name: 'Mi perro en todo', occasion: 'Mascotas', kind: 'set',
    about: 'El mismo perro de oreja caída y parche, con su nombre, en botón, imán, polo y tomatodo.',
    pieces: [
      { template: 'fam-boton-perro', label: 'Botón' },
      { template: 'fam-boton-perro', label: 'Imán de refri', on: 'square' },
      { template: 'fam-polo-perro', label: 'Polo' },
      { template: 'fam-tomatodo-perro', label: 'Tomatodo' },
    ],
  },
  {
    id: 'fam-grupo-manada', name: 'La manada', occasion: 'Mascotas', kind: 'familia',
    about: 'Un polo para cada uno de la casa con la misma huella, y un llavero con su cara para el perro.',
    pieces: [
      { template: 'fam-polo-manada', label: 'Papá', on: 'polo:l:pecho' },
      { template: 'fam-polo-manada', label: 'Mamá', on: 'polo:s:pecho', texts: { Quién: 'MAMÁ' } },
      { template: 'fam-polo-manada', label: 'Hijo', on: 'polo:n12:pecho', texts: { Quién: 'CACHORRO' } },
      { template: 'fam-boton-perro', label: 'Llavero o parche de pañoleta', on: 'round37' },
    ],
  },
  {
    id: 'fam-pareja-humano', name: 'Mi humano y yo', occasion: 'Mascotas', kind: 'pareja',
    about: 'El dueño lleva «papá de Toby» y Toby lleva su propia cara de llavero en la correa o de parche en la pañoleta.',
    pieces: [
      { template: 'fam-boton-papade', label: 'Para el dueño', texts: { Nombre: 'Toby' } },
      { template: 'fam-boton-perro', label: 'Llavero o parche de Toby', on: 'round37' },
    ],
  },
  {
    id: 'fam-set-papa-estrella', name: 'Papá, la estrella', occasion: 'Día del Padre', kind: 'set',
    about: 'El disco con sus grandes éxitos, el polo de la gira y su carné oficial: papá tratado como la leyenda que es.',
    pieces: [
      { template: 'fam-foto-polo-gira', label: 'Polo de la gira' },
      { template: 'fam-foto-disco-papa', label: 'Botón disco' },
      { template: 'fam-foto-carne-papa', label: 'Imán carné' },
    ],
  },
  {
    id: 'fam-set-expediente', name: 'Expediente de la mascota', occasion: 'Mascotas', kind: 'set',
    about: 'El cartel de «se busca», su foto en la huella y la casa donde todos sabemos quién manda.',
    pieces: [
      { template: 'fam-foto-se-busca', label: 'Imán: el cartel', on: 'square' },
      { template: 'fam-foto-huella', label: 'Botón: la huella' },
      { template: 'fam-vec-casa-mascotas', label: 'Imán: la casa', on: 'square' },
    ],
  },
] satisfies Project[];
