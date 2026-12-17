// La agenda de «Proyectos», de arriba abajo: lo que se viene, el resto del año y, después, las ocasiones sin fecha por tema.
import type { Occasion } from './ocasiones';

/** Cuántas fechas van en «Se viene»; las demás quedan plegadas en «Todo el año». */
export const SOON = 3;

/**
 * Las ocasiones sin fecha, por tema. Un tema con una sola ocasión de su mismo nombre (Deportes, Comida) va suelto,
 * a la altura de los grupos; si un día suma otras (la comida de Arequipa, la del Cusco), se vuelve grupo solo.
 * Lo que no esté en ninguno cae en «Y además», antes de «Cualquier día»: una ocasión nueva nunca se pierde.
 */
export const SECTIONS: readonly { name: string; occasions: readonly Occasion[] }[] = [
  { name: 'Momentos de la vida', occasions: ['Cumpleaños', 'Graduación', 'Boda', 'Baby shower', 'Bautizo y comunión'] },
  { name: 'Tu gente', occasions: ['Grupo de amigos', 'Mascotas'] },
  { name: 'Lugares y viajes', occasions: ['Viajes', 'Lugares del Perú', 'Aguas termales'] },
  { name: 'Logros', occasions: ['Insignias y medallas', 'Números y récords'] },
  { name: 'Deportes', occasions: ['Deportes'] },
  { name: 'Comida', occasions: ['Comida'] },
];
export const OTHERS = 'Y además';

export interface Section<T> { name: string; items: T[]; /** Una ocasión que se llama como su tema: va suelta. */ alone: boolean }
/** Reparte en temas las ocasiones sin fecha (`list`, en su orden); las que sobran, al final en «Y además». */
export function sectionsOf<T>(list: readonly T[], occasionOf: (x: T) => string): Section<T>[] {
  const placed = new Set<T>();
  const named = SECTIONS.map(({ name, occasions }) => {
    const items = occasions.flatMap((o) => list.filter((x) => occasionOf(x) === o));
    items.forEach((x) => placed.add(x));
    return { name, items, alone: items.length === 1 && occasionOf(items[0]) === name };
  });
  return [...named, { name: OTHERS, items: list.filter((x) => !placed.has(x)), alone: false }].filter((s) => s.items.length > 0);
}
