// Cómo se ordena y se busca el catálogo: estantes por ocasión, lo que trae cada plantilla y un buscador que entiende lo que dice.
// Todo sale de la propia plantilla: una nueva cae sola en su estante y se encuentra por su nombre, su ocasión y sus textos.
import { nextOf } from '../proyectos/fechas';
import { plain } from '../texto';
import { palabras, type Ajustes } from '../proyectos/ajustes';
import type { Layer } from './model';

/** Lo que el catálogo mira de una plantilla. */
export interface Ficha { id: string; name: string; style: string; occasion?: string; also?: readonly string[]; /** Si se configura, también se encuentra por sus opciones («lluvia», «puna»). */ ajustes?: Pick<Ajustes, 'lista' | 'dice'> }

/** Los sets celebran juntas dos fiestas del 31 de octubre, y las amistades venían con dos nombres: aquí cada una es un estante. */
const SHELVES: Record<string, string[]> = {
  'Halloween y Canción Criolla': ['Halloween', 'Canción Criolla'],
  Amistad: ['Amigos'], 'Grupo de amigos': ['Amigos'],
};
export const OTHERS = 'Frases y adornos';
export const PLACES = 'Lugares del Perú';
/** Las ciudades de afuera (Madrid, París…) se dibujan igual que las del Perú, pero viven en «Viajes». */
export const ABROAD = 'Viajes';
const shelf = (o: string) => SHELVES[o] ?? [o];
/** Su estante y, si tiene ocasiones secundarias (`also`), también esos. */
export const shelvesOf = (t: Ficha): string[] => (t.occasion ? [...new Set([...shelf(t.occasion), ...(t.also ?? []).flatMap(shelf)])] : [OTHERS]);
/** Cuándo cae lo de un estante (Halloween no tiene fecha propia en el calendario: comparte la del set). */
export const nextShelf = (shelf: string, today: Date) =>
  nextOf(Object.keys(SHELVES).find((k) => SHELVES[k].includes(shelf) && nextOf(k, today)) ?? shelf, today);

/** Temas que agrupan los estantes sin fecha. Uno que no esté aquí sale en «Más». */
const THEMES: [string, string[]][] = [
  ['Para celebrar', ['Cumpleaños', 'Boda', 'Baby shower', 'Graduación', 'Aniversario', 'Bautizo y comunión', 'Logros', 'Agradecimiento', 'Eventos']],
  ['Para alguien', ['Amigos', 'Mascotas', 'Para el auto', 'Tu negocio']],
  ['Del Perú y de viaje', [PLACES, 'Viajes', 'Comida', 'Aguas termales']],
  ['Para cada gusto', ['Memes', 'Deportes', 'Insignias y medallas', 'Números y récords', OTHERS]],
];
export interface Shelf<T> { name: string; list: T[]; days?: number }
export interface Theme<T> { name: string; shelves: Shelf<T>[] }

/** El catálogo en temas: primero las fechas, de la más próxima a la más lejana; cada estante conserva el orden de la lista. */
export function themesOf<T extends Ficha>(list: readonly T[], today: Date): Theme<T>[] {
  const all = new Map<string, Shelf<T>>();
  for (const t of list) for (const name of shelvesOf(t)) {
    const s = all.get(name) ?? all.set(name, { name, list: [], days: nextShelf(name, today)?.days }).get(name)!;
    s.list.push(t);
  }
  const dated = [...all.values()].filter((s) => s.days !== undefined).sort((a, b) => a.days! - b.days!);
  const rest = THEMES.map(([name, names]) => ({ name, shelves: names.flatMap((n) => { const s = all.get(n); return s && s.days === undefined ? [s] : []; }) }));
  const known = new Set([...dated, ...rest.flatMap((x) => x.shelves)]);
  return [{ name: 'Fechas', shelves: dated }, ...rest, { name: 'Más', shelves: [...all.values()].filter((s) => !known.has(s)) }].filter((x) => x.shelves.length);
}

/** «Cusco, el puma» → «Cusco»: los lugares se eligen primero y después su dibujo. */
export const placeOf = (t: Ficha) => ((t.occasion === PLACES || (t.occasion === ABROAD && t.style === 'Lugares')) && t.name.includes(',') ? t.name.slice(0, t.name.indexOf(',')) : undefined);

/** Lo que hay que poner para dejarla propia. */
export const KINDS = { foto: 'Con tu foto', texto: 'Con texto', dibujo: 'Solo dibujo' } as const;
export type Kind = keyof typeof KINDS;
export const kindOf = (layers: readonly Layer[]): Kind =>
  layers.some((l) => l.type === 'image' && !l.photo) ? 'foto' : layers.some((l) => l.type === 'text' ? l.text.trim() : l.vivo?.tipo === 'letra') ? 'texto' : 'dibujo';

/** Palabras con las que la gente busca lo mismo. Cada fila se busca entera, pero lo que se escribió va primero. */
const SAME = [
  'papa papi papito viejo tayta padre', 'mama mami mamita vieja madre', 'bebe wawa guagua recien nacido baby', 'nino nina hijo hija chico',
  'novio novia enamorado enamorada pareja amor enamorados esposo esposa', 'boda matrimonio casados casarse casamiento novios', 'aniversario juntos',
  'amigo amiga amigos amistad causa yunta pata comadre compadre', 'gato michi gatito cat', 'perro perrito mascota firulais',
  'futbol pichanga cancha gol pelota voley deporte', 'cumple cumpleanos torta velas', 'profe profesor profesora maestro maestra miss docente',
  'trabajo oficina jefe jefa chamba lunes negocio', 'carro auto camioneta conductor volante', 'viaje ruta camino kilometros km carretera trekking',
  'navidad nacimiento paneton nochebuena', 'ano nuevo uvas cabala', 'halloween bruja fantasma calabaza', 'criolla jarana guitarra cajon',
  'comida ceviche lomo anticucho pollo brasa picante', 'cafe cafecito', 'cerveza chela brindis salud', 'abuelo abuela abuelito abuelita mamita papito',
  'graduacion egresado egresada promo promocion titulo', 'inca inka quechua andino cusco qosqo', 'sol inti', 'luna killa', 'montana apu nevado cerro ausangate',
  'corazon amor valentin', 'programador programadora codigo dev git', 'correr maraton carrera running', 'qr codigo',
].map((row) => row.split(' '));
/** Sin la ese del plural: «perros» encuentra «perro». */
const stem = (w: string) => (w.length > 4 ? w.replace(/(?<=[aeiou])s$/, '') : w);
const words = (s: string) => plain(s).split(/[^a-z0-9]+/).filter(Boolean);
const SYN = new Map<string, Set<string>>();
for (const row of SAME) for (const w of row) { const k = stem(w), set = SYN.get(k) ?? SYN.set(k, new Set()).get(k)!; row.forEach((x) => stem(x) !== k && set.add(stem(x))); }

/** Lo que se lee en la pieza, y lo que tiene sin decirlo. */
export interface Dicho { said: string; kind: Kind }
export const dichoDe = (layers: readonly Layer[]): Dicho => ({
  kind: kindOf(layers),
  said: [...layers.flatMap((l) => (l.type === 'text' ? [l.text.replaceAll('\n', ' ')] : l.vivo?.tipo === 'letra' && l.vivo.primera ? [l.vivo.text] : [])), ...layers.flatMap((l) => (l.vivo && l.vivo.tipo !== 'letra' ? [l.vivo.tipo === 'qr' ? 'qr' : 'ruta'] : [])), ...(kindOf(layers) === 'foto' ? ['foto'] : [])].join(' '),
});

/** Qué tanto responde `t` a lo buscado; 0 = no responde. Cada palabra tiene que estar en algún lado. */
export function score(t: Ficha, query: string, dicho?: Dicho): number {
  const asked = query.trim().split(/\s+/).filter(Boolean);
  if (!asked.length) return 1;
  const fields: [string[], number][] = [[words(t.name), 8], [shelvesOf(t).flatMap(words), 5], [words(dicho?.said ?? ''), 4], [words(t.style), 2], [t.ajustes ? words(palabras(t.ajustes)) : [], 3]];
  // lo que se está escribiendo vale desde su comienzo; un sinónimo, solo entero («can» no es «cañón»)
  const best = (w: string, open: boolean) => Math.max(0, ...fields.map(([list, weight]) => Math.max(0, ...list.map((x) => (x === w || stem(x) === w ? weight : open && w.length > 2 && x.startsWith(w) ? weight * 0.5 : 0)))));
  let total = 0;
  for (const raw of asked) {
    const parts = words(raw);
    if (!parts.length) continue;
    for (const part of parts) {
      const w = stem(part), own = best(w, true), like = own ? 0 : 0.4 * Math.max(0, ...[...(SYN.get(w) ?? [])].map((x) => best(x, false)));
      if (!own && !like) return 0;
      // quien escribe la tilde distingue «papá» de «papa»
      const accent = raw !== plain(raw) && t.name.toLowerCase().split(/[^\p{L}\d]+/u).includes(raw.toLowerCase()) ? 6 : 0;
      total += own + like + accent;
    }
  }
  return total || 1;
}
/** Las que responden, la mejor primero (a igual puntaje, en el orden de la lista). */
export const search = <T extends Ficha>(list: readonly T[], query: string, dichos: ReadonlyMap<string, Dicho> = new Map()): T[] =>
  list.map((t, i) => ({ t, i, s: score(t, query, dichos.get(t.id)) })).filter((x) => x.s > 0).sort((a, b) => b.s - a.s || a.i - b.i).map((x) => x.t);
