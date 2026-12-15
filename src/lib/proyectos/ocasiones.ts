/** Ocasiones de «Proyectos». Las que tienen fecha se ordenan por cuál viene primero (`fechas`); las demás, así. */
export const OCCASIONS = [
  'Navidad', 'Año Nuevo', 'Carnaval', 'San Valentín', 'Día de la Mujer', 'Día de la Madre', 'Día del Padre', 'Día del Cusco',
  'Día del Maestro', 'Fiestas Patrias', 'Día del Niño', 'Primavera', 'Halloween y Canción Criolla',
  'Grupo de amigos', 'Cumpleaños', 'Graduación', 'Boda', 'Baby shower', 'Mascotas', 'Para el auto',
] as const;
export type Occasion = (typeof OCCASIONS)[number];
