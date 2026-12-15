/** Ocasiones de «Proyectos», en el orden en que se muestran. */
export const OCCASIONS = [
  'San Valentín', 'Cumpleaños', 'Navidad', 'Año Nuevo', 'Día del Cusco', 'Día de la Madre', 'Día del Padre',
  'Fiestas Patrias', 'Halloween y Canción Criolla', 'Graduación', 'Boda', 'Baby shower', 'Mascotas', 'Para el auto',
] as const;
export type Occasion = (typeof OCCASIONS)[number];
