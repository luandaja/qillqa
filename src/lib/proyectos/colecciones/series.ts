import { TONOS } from '../plantillas/_coleccion';
import type { Piece, Project } from '../proyecto';

const VIAJE = [
  { layer: 'Lugar', label: '¿A dónde fuiste?', hint: 'CHACHAPOYAS' },
  { layer: 'Dato', label: 'Un dato del lugar', hint: 'Kuélap, 3000 m' },
  { layer: 'Fecha', label: '¿Cuándo?', hint: 'jul 2027' },
] as const;
/** Los lugares con dibujo propio (`plantillas/lugares`), en el orden en que se ofrecen. */
const LUGARES = [
  ['lima', 'Lima'], ['cusco', 'Cusco'], ['machupicchu', 'Machu Picchu'], ['arequipa', 'Arequipa'], ['trujillo', 'Trujillo'], ['chiclayo', 'Chiclayo'], ['piura', 'Piura'],
  ['nazca', 'Nazca'], ['chalhuanca', 'Chalhuanca'], ['abancay', 'Abancay'], ['andahuaylas', 'Andahuaylas'], ['ayacucho', 'Ayacucho'], ['quillabamba', 'Quillabamba'], ['huanca', 'Señor de Huanca'],
  ['puno', 'Puno'], ['ica', 'Ica'], ['huaraz', 'Huaraz'], ['huancayo', 'Huancayo'], ['cajamarca', 'Cajamarca'], ['huanuco', 'Huánuco'], ['tacna', 'Tacna'], ['tumbes', 'Tumbes'],
  ['iquitos', 'Iquitos'], ['pucallpa', 'Pucallpa'], ['tarapoto', 'Tarapoto'], ['chachapoyas', 'Chachapoyas'], ['maldonado', 'Puerto Maldonado'],
].map(([id, label]) => ({ template: `lug-${id}`, label, place: true }));
const PAISAJES = [
  { template: 'col-viaje-montana', label: 'Montaña' }, { template: 'col-viaje-ciudad', label: 'Ciudad' }, { template: 'col-viaje-playa', label: 'Playa' },
  { template: 'col-viaje-selva', label: 'Selva' }, { template: 'col-viaje-camino', label: 'Carretera' }, { template: 'col-viaje-foto', label: 'Tu foto' },
];
const PAREJA = [{ template: 'col-par-foto', label: 'Foto entera' }, { template: 'col-par-sol', label: 'Foto en el sol' }];
const VIAJES = { add: 'Otro viaje', count: 'Número', flush: true, tones: TONOS, ask: VIAJE, molds: [...LUGARES, ...PAISAJES], pair: PAREJA };
/** Las paradas de una ruta: el dibujo de cada lugar y, al lado, su foto. */
const paradas = (ids: readonly string[]): Piece[] => ids.flatMap((id, i): Piece[] => {
  const { label } = LUGARES.find((x) => x.template === `lug-${id}`)!, tone = [4, 5, 1, 0, 2, 3, 4, 1, 0][i % 9];
  return [
    { template: `lug-${id}`, label, tone, texts: { Número: `N.º ${i + 1}` } },
    { template: PAREJA[i % 2].template, label: `${label}, foto`, tone, texts: { Lugar: label.toLocaleUpperCase('es') } },
  ];
});
const viaje = (molde: string, label: string, tone: number) => ({ template: `col-viaje-${molde}`, label, tone });
const tramo = (n: number, molde: string, label: string, tone: number) => ({ template: `col-ruta-${molde}`, label, tone, texts: { Número: `N.º ${n}` } });
const sello = (molde: string, label: string, tone: number) => ({ template: `col-sello-${molde}`, label, tone });

// Colecciones que crecen. Comparten tonos y letra (`_coleccion`): se pueden juntar en la misma refri o laptop.
export default [
  {
    id: 'col-viajes', name: 'Imanes de mis viajes', occasion: 'Viajes', kind: 'serie',
    about: 'Un imán por viaje. El paisaje llega a los lados siempre a la misma altura, así que cada imán nuevo alarga el panorama en la refri.',
    pieces: [viaje('montana', 'Ausangate', 0), viaje('ciudad', 'Arequipa', 1), viaje('playa', 'Máncora', 2), viaje('selva', 'Tambopata', 3), viaje('camino', 'Patapampa', 4), viaje('foto', 'Huchuy Qosqo', 5)],
    serie: VIAJES,
  },
  {
    id: 'col-roadtrip', name: 'Road trip: Lima, Cusco y Ayacucho', occasion: 'Viajes', kind: 'serie',
    about: 'Nueve paradas, cada una con su dibujo y tu foto al lado, y un imán con toda la ruta. Puestos en fila, el paisaje no se corta.',
    pieces: [...paradas(['lima', 'nazca', 'chalhuanca', 'abancay', 'cusco', 'quillabamba', 'huanca', 'andahuaylas', 'ayacucho']), { template: 'col-itinerario', label: 'La ruta', tone: 5 }],
    serie: { ...VIAJES, add: 'Otra parada', whole: true },
  },
  {
    id: 'col-peru', name: 'Perú, ciudad por ciudad', occasion: 'Lugares del Perú', kind: 'serie',
    about: 'Empieza por la tuya y suma las que vayas conociendo. Hay 27 lugares con dibujo propio, y a cada uno le puedes poner tu foto al lado.',
    pieces: ['cusco', 'lima', 'arequipa', 'iquitos'].map((id) => LUGARES.find((x) => x.template === `lug-${id}`)!).map(({ template, label }, i) => ({ template, label, texts: { Número: `N.º ${i + 1}` } })),
    serie: { ...VIAJES, add: 'Otro lugar' },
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
    about: 'Para los road trips: un imán por tramo y la carretera pasa de uno al otro. Con cada salida se hace más larga.',
    pieces: [tramo(1, 'recta', 'Puno', 5), tramo(2, 'abra', 'La Raya', 1), tramo(3, 'curvas', 'Arequipa', 0), tramo(4, 'lago', 'Puerto Maldonado', 3)],
    serie: {
      add: 'Otro tramo', count: 'Número', flush: true, tones: TONOS,
      ask: [
        { layer: 'Tramo', label: '¿De dónde a dónde?', hint: 'Abancay a Ayacucho' },
        { layer: 'Distancia', label: 'Kilómetros o altura', hint: '389 km' },
        { layer: 'Fecha', label: '¿Cuándo?', hint: 'jul 2027' },
      ],
      molds: [{ template: 'col-ruta-recta', label: 'Recta' }, { template: 'col-ruta-curvas', label: 'Curvas' }, { template: 'col-ruta-abra', label: 'Abra' }, { template: 'col-ruta-lago', label: 'Puente' }],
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
    id: 'col-carreras', name: 'Mis dorsales', occasion: 'Números y récords', kind: 'serie',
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
    pieces: [{ template: 'col-abra', label: 'Patapampa', tone: 0 }, { template: 'col-auto-km', label: '100 000 km', tone: 1 }, { template: 'col-abra', label: 'La Raya', tone: 3, texts: { Abra: 'LA RAYA', Altura: '4338 m', Fecha: 'jul 2026' } }],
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
