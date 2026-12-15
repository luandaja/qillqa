/** Ocasiones de «Proyectos». Las que tienen fecha se ordenan por cuál viene primero (`fechas`); las demás, así. */
export const OCCASIONS = [
  'Navidad', 'Año Nuevo', 'Compadres y comadres', 'Carnaval', 'San Valentín', 'Día de la Mujer', 'Vuelta a clases', 'Cruz Velacuy', 'Día de la Madre',
  'Corpus Christi', 'Día del Padre', 'Día del Cusco', 'Día del Maestro', 'Virgen del Carmen', 'Fiestas Patrias', 'Día del Niño',
  'Programadores', 'Primavera', 'Halloween y Canción Criolla', 'Todos los Santos',
  'Grupo de amigos', 'Cumpleaños', 'Graduación', 'Boda', 'Baby shower', 'Bautizo y comunión', 'Mascotas', 'Para el auto',
  'Viajes', 'Lugares del Perú', 'Aguas termales', 'Números y récords', 'Comida', 'Deportes', 'Tu negocio',
] as const;
export type Occasion = (typeof OCCASIONS)[number];
