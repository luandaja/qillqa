import { TONOS } from '../plantillas/_coleccion';
import { LUGARES } from './lugares';
import type { Piece, Project } from '../proyecto';
import { serpentina, type Via } from '../vias';

const VIAJE = [
  { layer: 'Lugar', label: '¿A dónde fuiste?', hint: 'CHACHAPOYAS' },
  { layer: 'Dato', label: 'Un dato del lugar', hint: 'Kuélap, 3000 m' },
  { layer: 'Fecha', label: '¿Cuándo?', hint: 'jul 2027' },
] as const;
const PAISAJES = [
  { template: 'col-viaje-montana', label: 'Montaña' }, { template: 'col-viaje-ciudad', label: 'Ciudad' }, { template: 'col-viaje-playa', label: 'Playa' }, { template: 'col-viaje-playa-2', label: 'Caballitos de totora' },
  { template: 'col-viaje-selva', label: 'Selva' }, { template: 'col-viaje-camino', label: 'Carretera' }, { template: 'col-viaje-foto', label: 'Tu foto' },
];
const PAREJA = [{ template: 'col-par-foto', label: 'Foto entera' }, { template: 'col-par-sol', label: 'Foto en el sol' }];
const VIAJES = { add: 'Otro viaje', count: 'Número', flush: true, tones: TONOS, ask: VIAJE, molds: [...LUGARES, ...PAISAJES], pair: PAREJA };
const lugar = (id: string) => LUGARES.find((x) => x.template.startsWith(`lug-${id}-`))!;
/** Las paradas de una ruta: un dibujo de cada lugar y, al lado, su foto. */
const paradas = (ids: readonly string[]): Piece[] => ids.flatMap((id, i): Piece[] => {
  const { template, label, photos } = lugar(id), tone = [4, 5, 1, 0, 2, 3, 4, 1, 0][i % 9];
  // la foto de una ciudad ya trae su nombre; la de un punto especial es una de las de la colección
  return [{ template, label, tone }, { label: `${label}, foto`, tone, ...(photos ? { template: photos[0].template } : { template: PAREJA[i % 2].template, texts: { Lugar: label.toLocaleUpperCase('es') } }) }];
});
const viaje = (molde: string, label: string, tone: number) => ({ template: `col-viaje-${molde}`, label, tone });
const tramo = (n: number, molde: string, label: string, tone: number, fecha: string, via?: Via) => ({ template: `col-ruta-${molde}`, label, tone, texts: { Número: `N.º ${n}`, Fecha: fecha }, ...(via ? { via } : {}) });
const sello = (molde: string, label: string, tone: number) => ({ template: `col-sello-${molde}`, label, tone });

/** Los biomas de `_orilla`, de la costa a la selva: sirven donde no hay un dibujo del lugar. */
const BIOMAS = [
  ['costa', 'Costa y mar'], ['lomas', 'Lomas con amancaes'], ['cactus', 'Valle de cactus'], ['seco', 'Bosque seco'], ['manglar', 'Manglar'], ['andenes', 'Andenes'], ['valle', 'Valle de flores'], ['quenual', 'Queñuales'],
  ['puna', 'Puna'], ['laguna', 'Laguna de altura'], ['nevado', 'Nevados'], ['totoral', 'Totoral'], ['nubes', 'Bosque de nubes'], ['selva', 'Selva alta'], ['aguajal', 'Selva baja'],
] as const;
type BiomaDeRuta = (typeof BIOMAS)[number][0];
const bioma = (id: BiomaDeRuta) => BIOMAS.find(([x]) => x === id)![1];
/** Un viaje de muestra: en cada lugar, una parada con su nombre y al lado la foto. La pista dobla sola cada cuatro. */
const CON_PARADAS: readonly (readonly [BiomaDeRuta, string?, string?, string?])[] = [
  ['costa', 'LIMA', '0 km', '150 m'], ['cactus'], ['andenes', 'CANTA', '105 km', '2850 m'], ['andenes'], ['laguna'], ['puna'],
  ['valle', 'TARMA', '350 km', '3050 m'], ['valle'], ['nubes', 'OXAPAMPA', '498 km', '1814 m'], ['nubes'], ['selva', 'PRUSIA', '574 km', '800 m'], ['selva'],
];
const recorridoDeParadas = serpentina(CON_PARADAS.length, 4);

// Colecciones que crecen. Comparten tonos y letra (`_coleccion`): se pueden juntar en la misma refri o laptop.
export default [
  {
    id: 'col-viajes', name: 'Imanes de mis viajes', occasion: 'Viajes', kind: 'serie',
    about: 'Un imán por viaje. Puestos en fila, los paisajes se juntan y el panorama sigue en la refri. Para 25 ciudades del Perú, dos puntos especiales y ciudades de afuera como Madrid, Barcelona, París, Londres y Venecia hay además dibujos propios.',
    pieces: [viaje('montana', 'Ausangate', 0), viaje('ciudad', 'Arequipa', 1), viaje('playa', 'Máncora', 2), viaje('selva', 'Tambopata', 3), viaje('camino', 'Patapampa', 4), viaje('foto', 'Huchuy Qosqo', 5)],
    serie: VIAJES,
  },
  {
    id: 'col-roadtrip', name: 'Road trip: Lima, Cusco y Ayacucho', occasion: 'Viajes', kind: 'serie',
    about: 'Nueve paradas, cada una dibujada con la técnica de su tierra y con tu foto al lado, y un imán con toda la ruta.',
    pieces: [...paradas(['lima', 'nazca', 'chalhuanca', 'abancay', 'cusco', 'quillabamba', 'huanca', 'andahuaylas', 'ayacucho']), { template: 'col-itinerario', label: 'La ruta', tone: 5 }],
    serie: { ...VIAJES, add: 'Otra parada', whole: true, flush: false },
  },
  {
    id: 'col-peru', name: 'Perú, ciudad por ciudad', occasion: 'Lugares del Perú', kind: 'serie',
    about: 'Empieza por la tuya y suma las que vayas conociendo. Hay 25 ciudades con cuatro dibujos cada una y dos puntos especiales, y a cualquiera le puedes poner tu foto al lado.',
    pieces: ['cusco', 'lima', 'arequipa', 'iquitos'].map(lugar).map(({ template, label }) => ({ template, label })),
    serie: { ...VIAJES, molds: [...LUGARES.filter((x) => !x.abroad), ...PAISAJES], add: 'Otro lugar', flush: false },
  },
  {
    id: 'col-termas', name: 'Aguas termales del Perú', occasion: 'Aguas termales', kind: 'serie',
    about: 'Un imán por cada poza donde te metiste, con los grados del agua. Calzan con los imanes de viaje.',
    pieces: [{ template: 'col-terma-poza', label: 'Cocalmayo', tone: 1 }, { template: 'col-terma-noche', label: 'Lares', tone: 4 }, { template: 'col-terma-grados', label: 'Cocalmayo, grados', tone: 0 }, { template: 'col-par-sol', label: 'Cocalmayo, foto', tone: 0, texts: { Frase: 'YA NO SALIMOS', Lugar: 'COCALMAYO' } }],
    serie: {
      add: 'Otra poza', flush: true, tones: TONOS, pair: PAREJA,
      ask: [
        { layer: 'Lugar', label: '¿Dónde te metiste?', hint: 'CCONOC' }, { layer: 'Dato', label: '¿Dónde queda?', hint: 'Curahuasi, Apurímac' },
        { layer: 'Temperatura', label: '¿A cuántos grados?', hint: '40 °C' }, { layer: 'Fecha', label: '¿Cuándo?', hint: 'jul 2027' },
      ],
      molds: [{ template: 'col-terma-poza', label: 'De día' }, { template: 'col-terma-noche', label: 'De noche' }, { template: 'col-terma-grados', label: 'Los grados' }],
      places: [
        { name: 'Cocalmayo', about: 'Santa Teresa, Cusco' }, { name: 'Lares', about: 'Calca, Cusco' }, { name: 'Aguas Calientes', about: 'Machupicchu, Cusco' }, { name: 'Cconoc', about: 'Curahuasi, Apurímac' },
        { name: 'Pincahuacho', about: 'Chalhuanca, Apurímac' }, { name: 'La Calera', about: 'Chivay, Arequipa' }, { name: 'Baños del Inca', about: 'Cajamarca' }, { name: 'Churín', about: 'Oyón, Lima' },
      ],
    },
  },
  {
    id: 'col-rutas', name: 'La ruta que sigue', occasion: 'Viajes', kind: 'serie',
    about: 'Un imán por tramo y la carretera pasa de uno al otro, a los lados, hacia arriba o doblando. Con altiplano, abras, dunas, la pampa de Nazca, selva y cinco puentes.',
    pieces: [
      tramo(1, 'recta', 'Puno', 5, 'jul 2026'), tramo(2, 'abra', 'Málaga', 1, 'ago 2026'), tramo(3, 'ichu', 'Q’eswachaka', 0, 'ago 2026'), tramo(4, 'curvas', 'Arequipa', 2, 'oct 2026', 'izq-aba'),
      tramo(5, 'oasis', 'Huacachina', 0, 'feb 2027', 'izq-arr'), tramo(6, 'nazca', 'Nazca', 5, 'feb 2027'), tramo(7, 'lago', 'Puerto Maldonado', 1, 'abr 2027'), tramo(8, 'nubes', 'Quillabamba', 3, 'may 2027', 'aba-der'),
      tramo(9, 'costa', 'Paracas', 5, 'jun 2027', 'arr-der'), tramo(10, 'arco', 'Urubamba', 1, 'jul 2027'), tramo(11, 'canon', 'Huallanca', 2, 'ago 2027'), tramo(12, 'seco', 'Piura', 0, 'ago 2027', 'izq-aba'),
      tramo(13, 'fierro', 'Camaná', 3, 'set 2027', 'arr-aba'), tramo(14, 'piedra', 'Sicuani', 4, 'oct 2027', 'izq-arr'),
    ],
    serie: {
      add: 'Otro tramo', count: 'Número', flush: true, tones: TONOS,
      ask: [
        { layer: 'Tramo', label: '¿De dónde a dónde?', hint: 'Abancay a Ayacucho' },
        { layer: 'Distancia', label: 'Kilómetros o altura', hint: '389 km' },
        { layer: 'Fecha', label: '¿Cuándo?', hint: 'jul 2027' },
      ],
      molds: [
        { template: 'col-ruta-recta', label: 'Altiplano' }, { template: 'col-ruta-abra', label: 'Abra' }, { template: 'col-ruta-curvas', label: 'Volcán' }, { template: 'col-ruta-canon', label: 'Cañón y túnel' }, { template: 'col-ruta-oasis', label: 'Oasis y dunas' }, { template: 'col-ruta-nazca', label: 'Pampa de Nazca' },
        { template: 'col-ruta-costa', label: 'Paracas' }, { template: 'col-ruta-seco', label: 'Bosque seco' }, { template: 'col-ruta-nubes', label: 'Bosque de nubes' }, { template: 'col-ruta-lago', label: 'Puente colgante' }, { template: 'col-ruta-arco', label: 'Puente de arco' }, { template: 'col-ruta-fierro', label: 'Puente de fierro' }, { template: 'col-ruta-piedra', label: 'Puente de piedra' }, { template: 'col-ruta-ichu', label: 'Puente de ichu' },
      ],
    },
  },
  {
    id: 'col-ruta-fotos', name: 'Tu ruta con paradas', occasion: 'Viajes', kind: 'serie',
    about: 'La carretera pasa por todos los imanes: en unos va el nombre de cada lugar y en los demás, tus fotos. Quince paisajes del Perú, del mar a la selva. Agrega las paradas que quieras y ármala en fila, en cuadro o doblando.',
    pieces: CON_PARADAS.map(([id, lugar, km, altura], i): Piece => ({
      ...(lugar ? { template: `col-ruta-parada-${id}`, label: lugar[0] + lugar.slice(1).toLocaleLowerCase('es'), texts: { Lugar: lugar, Distancia: km!, Altura: altura! } } : { template: `col-ruta-foto-${id}`, label: `Tu foto, ${bioma(id).toLocaleLowerCase('es')}` }), via: recorridoDeParadas[i],
    })),
    // un solo tono: la carretera tiene que ser la misma en todas
    serie: {
      add: 'Otra parada', flush: true, whole: true, tones: [TONOS[0]],
      ask: [{ layer: 'Lugar', label: '¿Qué lugar es?', hint: 'CANTA' }, { layer: 'Distancia', label: '¿A cuántos kilómetros?', hint: '105 km' }, { layer: 'Altura', label: '¿A qué altura?', hint: '2850 m' }],
      molds: [
        ...BIOMAS.flatMap(([id, label]) => [{ template: `col-ruta-parada-${id}`, label }, { template: `col-ruta-foto-${id}`, label: `${label}, tu foto` }]),
        { template: 'col-ruta-foto', label: 'Tu foto, con nombre' }, { template: 'col-ruta-titulo', label: 'Título' },
      ],
    },
  },
  {
    id: 'col-sellos', name: 'Sellos para la laptop', occasion: 'Viajes', kind: 'serie',
    about: 'Un sticker de una tinta por lugar, cada uno con su silueta. Van bien en la laptop, la maleta o el tomatodo.',
    pieces: [sello('ovalo', 'Puno', 4), sello('octogono', 'Arequipa', 0), sello('boleto', 'Tambopata', 3), sello('triangulo', 'Máncora', 1)],
    serie: {
      add: 'Otro sello', count: 'Número', tones: TONOS, ask: VIAJE,
      molds: [{ template: 'col-sello-ovalo', label: 'Óvalo' }, { template: 'col-sello-octogono', label: 'Octógono' }, { template: 'col-sello-boleto', label: 'Boleto' }, { template: 'col-sello-triangulo', label: 'Triángulo' }],
    },
  },
  {
    id: 'col-anios', name: 'Un año, una foto', occasion: 'Viajes', kind: 'serie',
    about: 'Cada fin de año, la foto que lo resume. El año sube solo y la fila de imanes cuenta la historia.',
    pieces: [{ template: 'col-anio', label: '2026', tone: 0 }, { template: 'col-anio', label: '2027', tone: 1, texts: { Año: '2027', Frase: 'el año de los viajes' } }, { template: 'col-anio', label: '2028', tone: 2, texts: { Año: '2028', Frase: 'el año del perro' } }],
    serie: { add: 'Otro año', count: 'Año', tones: TONOS, ask: [{ layer: 'Frase', label: '¿Qué año fue?', hint: 'el año de la mudanza' }], molds: [{ template: 'col-anio', label: 'Foto' }] },
  },
  {
    id: 'col-carreras', name: 'Mis dorsales', occasion: 'Números y récords', also: ['Deportes'], kind: 'serie',
    about: 'Un imán por carrera, como el número que se prende al polo. Pones distancia y tiempo, y el ritmo sale calculado.',
    pieces: [{ template: 'col-dorsal', label: 'Media de Cusco', tone: 0 }, { template: 'col-dorsal-tiempo', label: 'Valle Sagrado', tone: 1 }, { template: 'col-dorsal-distancia', label: 'Maratón de Lima', tone: 4 }],
    serie: {
      add: 'Otra carrera', tones: TONOS,
      ask: [
        { layer: 'Carrera', label: '¿Qué carrera fue?', hint: 'MEDIA DE AREQUIPA' }, { layer: 'Distancia', label: 'Distancia', hint: '21,1 km' },
        { layer: 'Tiempo', label: 'Tiempo', hint: '1:58:40' }, { layer: 'Dorsal', label: 'Número de dorsal', hint: '1287' }, { layer: 'Fecha', label: '¿Cuándo?', hint: 'sep 2027' },
      ],
      molds: [{ template: 'col-dorsal', label: 'Dorsal' }, { template: 'col-dorsal-tiempo', label: 'Tiempo' }, { template: 'col-dorsal-distancia', label: 'Distancia' }],
    },
  },
  {
    id: 'col-abras', name: 'Hasta dónde llegó el auto', occasion: 'Para el auto', kind: 'serie',
    about: 'Un sticker por cada abra cruzada y por cada marca del odómetro. Se van sumando en la luneta o la guantera.',
    pieces: [{ template: 'col-abra', label: 'Málaga', tone: 0 }, { template: 'col-auto-km', label: '100 000 km', tone: 1 }, { template: 'col-abra', label: 'La Raya', tone: 3, texts: { Abra: 'LA RAYA', Altura: '4338 m', Fecha: 'jul 2026' } }],
    serie: {
      add: 'Otra marca', tones: TONOS,
      ask: [{ layer: 'Abra', label: 'Abra, o nombre del auto', hint: 'LA RAYA' }, { layer: 'Altura', label: 'Altura o kilómetros', hint: '4338 m' }, { layer: 'Fecha', label: '¿Cuándo?', hint: 'jul 2027' }],
      molds: [{ template: 'col-abra', label: 'Abra' }, { template: 'col-auto-km', label: 'Kilómetros' }],
    },
  },
  {
    id: 'ter-kit', name: 'Kit de la poza', occasion: 'Aguas termales', kind: 'set',
    about: 'Para repartir a la vuelta: dos botones, un sticker y el tomatodo de quien se quedó una hora más.',
    pieces: [{ template: 'ter-boton-cinco', label: 'Botón' }, { template: 'ter-boton-pasa', label: 'Imán' }, { template: 'ter-stk-caldo', label: 'Sticker' }, { template: 'ter-tomatodo-remojo', label: 'Tomatodo' }],
  },
] satisfies Project[];
