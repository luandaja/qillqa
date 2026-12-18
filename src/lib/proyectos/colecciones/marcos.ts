import type { Piece, Project } from '../proyecto';
import { borde } from '../borde';
import { serpentina } from '../vias';

type Dicho = readonly [dato: string, que: string];
/** Fotos con un solo marco. `dichos`: en qué casilla, contando desde 0 como se lee, va algo escrito en vez de una foto. */
const enmarcado = (columnas: number, filas: number, aspecto: Record<string, string>, dichos: Record<number, Dicho>): Pick<Project, 'kind' | 'sueltas' | 'cuadro' | 'pieces'> => ({
  kind: 'set', sueltas: true, cuadro: columnas,
  pieces: borde(columnas, filas).map((lugar, i): Piece => {
    const dicho = dichos[i];
    return { template: 'col-marco-foto', ajustes: { ...aspecto, lugar, lleva: dicho ? 'dato' : 'foto' }, label: dicho ? 'Lo escrito' : 'Tu foto', ...(dicho ? { texts: { Dato: dicho[0], 'Qué es': dicho[1] } } : {}) };
  }),
});
/** Solo fotos y el camino, que va y vuelve por todas. */
const enPista = (columnas: number, filas: number): Pick<Project, 'kind' | 'sueltas' | 'cuadro' | 'pieces'> =>
  ({ kind: 'set', sueltas: true, cuadro: columnas, pieces: serpentina(columnas * filas, columnas).map((via): Piece => ({ template: 'col-ruta-foto', via, label: 'Tu foto' })) });

// Cuadros de fotos con un marco para todos. Cada uno es de una ocasión, con su marco y su forma; el nombre y los datos se cambian en la pieza.
export default [
  {
    id: 'marco-pista', name: 'Tus fotos en la pista', occasion: 'Viajes', ...enPista(4, 3),
    about: 'Doce fotos sin nada encima más que la pista, que va y vuelve por todas. Puede ser pista, trocha, tren o camino inca.',
  },
  {
    id: 'marco-pista-3x3', name: 'Tus fotos en la pista, 3 × 3', occasion: 'Viajes', ...enPista(3, 3), version: { de: 'marco-pista', enlace: '3 × 3' },
    about: 'Nueve fotos y la pista que las une.',
  },
  {
    id: 'marco-avion', name: 'Por avión', occasion: 'Viajes', ...enmarcado(3, 3, { marco: 'sobre' }, { 4: ['AREQUIPA', 'julio de 2026'], 2: ['2335 m', 'de altura'] }),
    about: 'Las fotos del viaje dentro de un sobre de correo aéreo: las franjas rojas y azules dan la vuelta al cuadro y el lugar va al medio.',
  },
  {
    id: 'marco-tren', name: 'Un viaje en tren', occasion: 'Viajes', ...enmarcado(3, 3, { marco: 'doble', color: 'crema', camino: 'tren' }, { 4: ['PUNO', 'desde Cusco'], 3: ['10 HORAS', 'de viaje'], 8: ['3827 m', 'de altura'] }),
    about: 'La línea del tren rodea el nombre del lugar, y alrededor van tus fotos con un marco crema de doble filo.',
  },
  {
    id: 'marco-caminata', name: 'La caminata', occasion: 'Viajes', also: ['Lugares del Perú'], ...enmarcado(5, 3, { marco: 'greca', color: 'mostaza', camino: 'piedra' }, { 7: ['CHOQUEQUIRAO', 'llegamos a pie'], 6: ['64 km', 'ida y vuelta'], 8: ['4 DÍAS', 'de camino'], 2: ['3050 m', 'de altura'] }),
    about: 'Para una ruta a pie: el camino de piedra rodea la meta y los números de la caminata, con un marco escalonado por fuera.',
  },
  {
    id: 'marco-pareja', name: 'Nuestra historia', occasion: 'San Valentín', also: ['Boda'], ...enmarcado(3, 3, { marco: 'doble', color: 'rojo' }, { 4: ['ANDREA Y LUIS', 'desde 2019'], 0: ['7 AÑOS', 'juntos'] }),
    about: 'Siete fotos de los dos, sus nombres al medio y los años que llevan. Para un aniversario, cambia los números.',
  },
  {
    id: 'marco-boda', name: 'El cuadro de la boda', occasion: 'Boda', ...enmarcado(5, 3, { marco: 'doble', color: 'crema', ancho: 'delgada' }, { 7: ['EDUARDO Y YAS', '12 de diciembre de 2026'] }),
    about: 'Catorce fotos de la fiesta alrededor de los nombres y la fecha, con un marco crema delgado. Para armarlo con lo que tomaron los invitados.',
  },
  {
    id: 'marco-mascota', name: 'Su álbum', occasion: 'Mascotas', ...enmarcado(3, 2, { marco: 'greca', color: 'mostaza' }, { 0: ['BRUNO', 'el engreído'], 5: ['4 AÑOS', 'en casa'] }),
    about: 'Cuatro fotos de tu mascota, su nombre en una esquina y los años que lleva en casa en la otra.',
  },
  {
    id: 'marco-amigos', name: 'Los de siempre', occasion: 'Grupo de amigos', ...enmarcado(4, 3, { marco: 'linea', color: 'mostaza' }, { 5: ['LOS DE SIEMPRE', 'desde 2012'], 10: ['0 FOTOS', 'donde salgamos todos'] }),
    about: 'Diez fotos del grupo con una sola línea que las encierra, el nombre que se pusieron y una broma que solo ustedes entienden.',
  },
  {
    id: 'marco-graduacion', name: 'De ingresante a titulado', occasion: 'Graduación', ...enmarcado(3, 3, { marco: 'liso', color: 'noche' }, { 4: ['XIMENA', 'Ingeniería Civil'], 6: ['5 AÑOS', 'de carrera'], 2: ['2026', 'promoción'] }),
    about: 'Del primer día a la foto con toga: seis fotos, el nombre y la carrera al medio, y los años que tomó.',
  },
  {
    id: 'marco-cumple', name: 'Todos sus años', occasion: 'Cumpleaños', ...enmarcado(4, 2, { marco: 'greca', color: 'rojo' }, { 1: ['PIERO', 'cumple'], 6: ['30 AÑOS', 'y contando'] }),
    about: 'Una foto de cada etapa, de bebé a hoy, con su nombre y los años que cumple.',
  },
  {
    id: 'marco-carrera', name: 'El día de la carrera', occasion: 'Deportes', also: ['Números y récords'], ...enmarcado(3, 3, { marco: 'linea', color: 'negro', camino: 'asfalto' }, { 4: ['42 km', 'Maratón de Lima'], 1: ['4:12:30', 'mi tiempo'], 7: ['KENNETH', 'número 1846'] }),
    about: 'La pista rodea la distancia, con tu tiempo arriba, tu nombre y tu número abajo, y las fotos de la carrera a los lados.',
  },
] satisfies Project[];
