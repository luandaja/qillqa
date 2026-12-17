/**
 * Ocasiones de «Proyectos». Las que tienen fecha se ordenan por cuál viene primero (`fechas`); las demás, así, y en la
 * agenda se agrupan por tema (`secciones`).
 *
 * Una plantilla o un proyecto tiene UNA ocasión principal (`occasion`): ahí vive, de ahí sale su enlace y es la que
 * cuenta en la búsqueda y en «Ver todo», donde nunca sale dos veces. Con `also` se muestra además en otras, pero solo
 * cuando de verdad sirve en las dos: «Mis primeros 10K» es un logro y también es de Deportes; un polo de fútbol
 * cualquiera no es un logro. Ante la duda, una sola. `also` no cambia nada de los diseños guardados.
 */
export const OCCASIONS = [
  'Navidad', 'Año Nuevo', 'Compadres y comadres', 'Carnaval', 'San Valentín', 'Día de la Mujer', 'Vuelta a clases', 'Cruz Velacuy', 'Día de la Madre',
  'Corpus Christi', 'Día del Padre', 'Día del Cusco', 'Día del Maestro', 'Virgen del Carmen', 'Fiestas Patrias', 'Día del Niño',
  'Programadores', 'Primavera', 'Halloween y Canción Criolla', 'Todos los Santos',
  'Grupo de amigos', 'Cumpleaños', 'Graduación', 'Boda', 'Baby shower', 'Bautizo y comunión', 'Mascotas', 'Para el auto',
  'Viajes', 'Lugares del Perú', 'Aguas termales', 'Insignias y medallas', 'Números y récords', 'Comida', 'Deportes', 'Tu negocio',
] as const;
export type Occasion = (typeof OCCASIONS)[number];
