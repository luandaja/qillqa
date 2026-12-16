import type { Project } from '../proyecto';

// Fechas del año que no tienen una colección propia.
export default [
  {
    id: 'car-grupo-comparsa', name: 'La comparsa', occasion: 'Carnaval', kind: 'familia',
    about: 'La espalda de toda la comparsa, con el nombre y el puesto de cada uno.',
    pieces: [
      { template: 'car-polo-comparsa', label: 'Guía' },
      { template: 'car-polo-comparsa', label: 'Tambor', on: 'polo:l:espalda', texts: { Quién: 'Amaru, tambor' } },
      { template: 'car-polo-comparsa', label: 'Quena', on: 'polo:s:espalda', texts: { Quién: 'Remy, quena' } },
      { template: 'car-polo-comparsa', label: 'Charango', on: 'polo:xl:espalda', texts: { Quién: 'Don Mario, charango' } },
    ],
  },
  {
    id: 'car-set-mojado', name: 'Para salir a mojarse', occasion: 'Carnaval', kind: 'set',
    about: 'El polo para que lo pinten y el tomatodo que no es para tomar.',
    pieces: [
      { template: 'car-polo-pintame', label: 'Polo' },
      { template: 'car-tomatodo-municion', label: 'Tomatodo' },
    ],
  },
  {
    id: 'muj-grupo-tercas', name: 'Las tercas de la familia', occasion: 'Día de la Mujer', kind: 'familia',
    about: 'Abuela, mamá, hija: cada una con su nombre y su año, y la misma frase para todas.',
    pieces: [
      { template: 'muj-polo-tercas', label: 'La abuela' },
      { template: 'muj-polo-tercas', label: 'La mamá', texts: { Nombre: 'Marcela', Año: '1974' } },
      { template: 'muj-polo-tercas', label: 'La hija', on: 'polo:s:frente', texts: { Nombre: 'Pierina', Año: '2001' } },
      { template: 'muj-polo-tercas', label: 'La nieta', on: 'polo:n8:frente', texts: { Nombre: 'Carla', Año: '2019' } },
    ],
  },
  {
    id: 'muj-grupo-nombres', name: 'Ellas y nosotras', occasion: 'Día de la Mujer', kind: 'familia',
    about: 'Tres peruanas que abrieron camino y, en la última línea, la que lleva el polo.',
    pieces: [
      { template: 'muj-polo-nombres', label: 'Marcela' },
      { template: 'muj-polo-nombres', label: 'Carla', on: 'polo:s:frente', texts: { Yo: 'y Carla.' } },
      { template: 'muj-polo-nombres', label: 'Pierina', on: 'polo:l:frente', texts: { Yo: 'y Pierina.' } },
    ],
  },
  {
    id: 'mae-grupo-plana', name: 'La plana docente', occasion: 'Día del Maestro', kind: 'familia',
    about: 'El pecho de todos los profes: el colegio es el mismo, cambian el nombre y el curso.',
    pieces: [
      { template: 'mae-polo-plana', label: 'Matemática', on: 'polo:s:pecho' },
      { template: 'mae-polo-plana', label: 'Comunicación', on: 'polo:l:pecho', texts: { Nombre: 'Mario Huamán', Curso: 'Comunicación' } },
      { template: 'mae-polo-plana', label: 'Educación Física', on: 'polo:xl:pecho', texts: { Nombre: 'Eduardo Salas', Curso: 'Educación Física' } },
      { template: 'mae-polo-plana', label: 'Dirección', texts: { Nombre: 'Pierina Medina', Curso: 'Dirección' } },
    ],
  },
  {
    id: 'mae-set-salon', name: 'De parte del salón', occasion: 'Día del Maestro', kind: 'set',
    about: 'El 20 en rojo, la foto con todos y los nombres de quienes lo regalan.',
    pieces: [
      { template: 'mae-boton-veinte', label: 'Botón' },
      { template: 'mae-foto-salon', label: 'Imán con la foto', on: 'square' },
      { template: 'mae-boton-alumnos', label: 'Imán con los nombres', on: 'square' },
    ],
  },
  {
    id: 'nin-set-museo', name: 'Exposición individual', occasion: 'Día del Niño', kind: 'set',
    about: 'Su dibujo con cartela de museo: en el polo, en el imán de la refri y en el botón de los abuelos.',
    pieces: [
      { template: 'nin-polo-museo', label: 'Polo', on: 'polo:n8:frente' },
      { template: 'nin-foto-museo', label: 'Imán', on: 'square' },
      { template: 'nin-foto-museo', label: 'Botón de los abuelos' },
    ],
  },
  {
    id: 'nin-grupo-primos', name: 'Cuando seamos grandes', occasion: 'Día del Niño', kind: 'familia',
    about: 'Para los primos o el salón: cada uno escribe lo que va a ser.',
    pieces: [
      { template: 'nin-polo-grande', label: 'Piero', on: 'polo:n8:frente' },
      { template: 'nin-polo-grande', label: 'Allison', on: 'polo:n8:frente', texts: { Sueño: 'arqueóloga', Nombre: 'Allison, 8 años' } },
      { template: 'nin-polo-grande', label: 'Kenneth', on: 'polo:n12:frente', texts: { Sueño: 'arquero', Nombre: 'Kenneth, 10 años' } },
    ],
  },
  {
    id: 'pri-set-jardin', name: 'Cuídese como planta', occasion: 'Primavera', kind: 'set',
    about: 'El tomatodo que pide agua y la gorra para el sol.',
    pieces: [
      { template: 'pri-tomatodo-riegame', label: 'Tomatodo' },
      { template: 'pri-gorro-en-flor', label: 'Gorra' },
    ],
  },
] satisfies Project[];
