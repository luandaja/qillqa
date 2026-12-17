import type { Project } from '../proyecto';

/** Un lugar en cuatro dibujos (turismo, gastronomía, flora y fauna), con la técnica de ahí, que se arma como rompecabezas en un cuadro de
 *  tres por tres con una foto cuadrada, una horizontal y una vertical (de dos imanes cada una). Todas llevan las mismas uniones en los
 *  cuatro lados, así que también encajan en otro orden. */
const lugar = (id: string, nombre: string, about: string, [a, b, c, d]: readonly (readonly [tema: string, label: string])[], occasion: Project['occasion'] = 'Lugares del Perú'): Project => ({
  id: `lug-set-${id}`, name: `${nombre}, rompecabezas`, loose: true, occasion, kind: 'set', about, cuadro: 3,
  pieces: [a, b, ['foto-arriba', 'Foto vertical, arriba'], ['foto', 'Tu foto'], c, ['foto-abajo', 'Foto vertical, abajo'], ['foto-izquierda', 'Foto horizontal, izquierda'], ['foto-derecha', 'Foto horizontal, derecha'], d].map(([tema, label]) => ({ template: `lug-${id}-${tema}`, label })),
});
/** El mismo cuadro, con una pieza que es solo el título en el centro y las demás sin nombre. */
const conTitulo = (p: Project): Project => ({
  ...p, id: `${p.id}-titulo`, name: p.name.replace('rompecabezas', 'con el título al centro'), about: 'El nombre en grande, en una sola pieza. Alrededor, los cuatro dibujos y dos fotos, una horizontal y una vertical.', titulo: true, version: { de: p.id, enlace: 'Con el título al centro' },
  // en el orden de `lugar`, la foto cuadrada es la cuarta y el tercer dibujo está al centro: ese dibujo pasa al sitio de la foto
  pieces: p.pieces.map((x, i) => (i === 3 ? p.pieces[4] : i === 4 ? { template: p.pieces[3].template.replace(/-foto$/, '-titulo'), label: 'Título' } : x)),
});

/** Lo mismo en botones redondos de 58 mm, cada uno por su cuenta: los cuatro dibujos, uno con foto y uno con el título. */
const enRedondo = ({ cuadro: _, ...p }: Project): Project => ({
  ...p, id: `${p.id}-redondo`, name: p.name.replace('rompecabezas', 'en redondo'), about: 'Seis botones de 58 mm: los cuatro dibujos, uno con tu foto y uno con el nombre en grande.', version: { de: p.id, enlace: 'En redondo' },
  pieces: [...p.pieces.filter((x) => !/-foto/.test(x.template)), p.pieces[3], { template: p.pieces[3].template.replace(/-foto$/, '-titulo'), label: 'Título' }].map((x) => ({ ...x, on: 'round' as const })),
});

const SETS: Project[] = [
  lugar('cusco', 'Cusco', 'Tejido en cuadrícula, un cuadro por hilo, como se diagrama el pallay: la Compañía, el maíz, el qantu y el puma en lana.',
    [['turismo', 'La Compañía'], ['maiz', 'Choclo'], ['qantu', 'Qantu'], ['puma', 'Puma']]),
  lugar('nazca', 'Nazca', 'Dos geoglifos, los productos del valle y el camarón, pintados a pincel con las tierras de la cerámica nasca.',
    [['colibri', 'Colibrí'], ['aji', 'Ají y pallar'], ['arbol', 'Huarango'], ['camaron', 'Camarón de río']]),
  lugar('machupicchu', 'Machu Picchu', 'Pintado como un quero, el vaso ceremonial de madera: color plano incrustado, hileras de tocapu y flores sueltas en el aire.',
    [['ciudadela', 'La ciudadela'], ['cafe', 'Café'], ['wakanki', 'Wakanki'], ['gallito', 'Gallito de las rocas']]),
  lugar('puno', 'Puno', 'Bordado sobre terciopelo, como los trajes de la Candelaria: hilo tendido, cordón dorado, perlas y lentejuelas.',
    [['balsa', 'Balsa de totora'], ['quinua', 'Quinua'], ['totora', 'Totora'], ['rana', 'Rana del Titicaca']]),
  lugar('lima', 'Lima', 'Paños de azulejo como los de los claustros de San Francisco y Santo Domingo: losetas a mano, azul cobalto y amarillo.',
    [['balcon', 'Balcón de cajón'], ['anticucho', 'Anticuchos'], ['amancaes', 'Flor de amancaes'], ['zarcillo', 'Zarcillo']]),
  lugar('arequipa', 'Arequipa', 'Tallado en sillar, como la portada de la Compañía, sobre los muros azules y rojos de Santa Catalina.',
    [['misti', 'El Misti'], ['rocoto', 'Rocoto'], ['texao', 'Texao'], ['condor', 'Cóndor']]),
  lugar('trujillo', 'Trujillo', 'Barro en relieve como los frisos de Chan Chan y color mineral como los murales de Huaca de la Luna.',
    [['luna', 'Huaca de la Luna'], ['shambar', 'Shámbar'], ['totora', 'Totora'], ['ardilla', 'Ardilla']]),
  lugar('huaraz', 'Huaraz', 'Con las reglas de la piedra de Chavín: ojos que miran hacia arriba, colmillos y figuras dentro de otras figuras.',
    [['cordillera', 'El Huascarán'], ['papa', 'Papa nativa'], ['puya', 'Puya de Raimondi'], ['condor', 'Cóndor']]),
  lugar('ayacucho', 'Ayacucho', 'Como un retablo: el cajón rojo, los pisos con figuras y las flores pintadas de una sola pincelada.',
    [['arco', 'Arco del Triunfo'], ['puca-picante', 'Puca picante'], ['tuna', 'Tuna y cochinilla'], ['vicuna', 'Vicuña']]),
  lugar('iquitos', 'Iquitos', 'Pintado sobre llanchama, la corteza batida de la selva, con negro de huito, rojo de achiote y verde de hoja.',
    [['casa-de-fierro', 'Casa de Fierro'], ['juane', 'Juane'], ['victoria', 'Victoria regia'], ['paiche', 'Paiche']]),
  lugar('cajamarca', 'Cajamarca', 'A pincel rápido sobre barro blanco, como la cerámica cursiva de la cultura Cajamarca: negro, rojo y espirales.',
    [['ventanillas', 'Ventanillas de Otuzco'], ['queso', 'Queso'], ['aguaymanto', 'Aguaymanto'], ['cometa', 'Cometa ventrigrís']]),
  lugar('ica', 'Ica', 'Bordado como un manto de Paracas: figuras repetidas de pie y de cabeza, con los colores que van rotando.',
    [['huacachina', 'Huacachina'], ['vid', 'La uva y la botija'], ['algodon', 'Algodón'], ['pinguino', 'Pingüino de Humboldt']]),
  lugar('tacna', 'Tacna', 'Picado sobre la roca, como los petroglifos de Miculla.',
    [['arco', 'Arco Parabólico'], ['picante', 'Picante a la tacneña'], ['olivo', 'Olivo'], ['suri', 'Suri']]),
  lugar('pucallpa', 'Pucallpa', 'Taraceado con maderas de la selva, pieza por pieza: la veta hace el agua, la hoja y el lomo del bufeo.',
    [['yarinacocha', 'Laguna de Yarinacocha'], ['patarashca', 'Patarashca'], ['yarina', 'Yarina'], ['bufeo', 'Bufeo colorado']]),
  lugar('maldonado', 'Puerto Maldonado', 'Trenzado en fibra de tamshi, en homenaje a la cestería del pueblo ese eja.',
    [['puente', 'Puente Continental'], ['castana', 'Castaña'], ['aguaje', 'Aguaje'], ['guacamayo', 'Guacamayo']]),
  lugar('piura', 'Piura', 'Como la cerámica de Chulucanas: lo claro se tapa con arcilla y el resto se ahúma con hojas de mango.',
    [['catedral', 'Catedral de Piura'], ['chicha', 'Chicha de jora'], ['algarrobo', 'Algarrobo y soña'], ['ballena', 'Ballena jorobada']]),
  lugar('quillabamba', 'Quillabamba', 'Con las franjas y los zigzags de la cushma de los pueblos de La Convención, en los pardos de sus cortezas.',
    [['tinajas', 'Siete Tinajas'], ['cacao', 'Cacao chuncho'], ['achiote', 'Achiote'], ['oso', 'Oso de anteojos']]),
  lugar('chiclayo', 'Chiclayo', 'En lámina de oro recortada con turquesa y concha engastadas, como la orfebrería de Sipán y Sicán.',
    [['catedral', 'Catedral de Chiclayo'], ['arroz-con-pato', 'Arroz con pato'], ['algodon', 'Algodón nativo'], ['pava', 'Pava aliblanca']]),
  lugar('huancayo', 'Huancayo', 'Como los mates burilados de Cochas: la cáscara quemada, el dibujo claro y cada espacio lleno.',
    [['torre-torre', 'Torre Torre'], ['huancaina', 'Papa a la huancaína'], ['tarwi', 'Tarwi en flor'], ['chiguanco', 'Zorzal chiguanco']]),
  lugar('huanuco', 'Huánuco', 'Con las líneas incisas y los rellenos rojos y amarillos de la cerámica de Kotosh.',
    [['manos', 'Manos Cruzadas'], ['locro', 'Locro de gallina'], ['quina', 'Flor de la quina'], ['guacharo', 'Guácharo']]),
  lugar('tumbes', 'Tumbes', 'En mosaico de concha y piedra, con los colores del mullu que se trabajaba en la costa norte.',
    [['manglares', 'Manglares'], ['conchas', 'Conchas negras'], ['mangle', 'Mangle rojo'], ['cocodrilo', 'Cocodrilo de Tumbes']]),
  lugar('tarapoto', 'Tarapoto', 'Con las tierras y los quingos de la cerámica de Chazuta.',
    [['ahuashiyacu', 'Catarata de Ahuashiyacu'], ['cecina', 'Tacacho con cecina'], ['sacha-inchi', 'Sacha inchi'], ['mono-tocon', 'Mono tocón']]),
  lugar('chachapoyas', 'Chachapoyas', 'Armado laja por laja, como los muros y los frisos de Kuélap.',
    [['kuelap', 'Kuélap'], ['pitahaya', 'Pitahaya'], ['orquidea', 'Orquídea kovachii'], ['colibri', 'Colibrí cola de espátula']]),
  lugar('abancay', 'Abancay', 'Una maqueta de piedra con andenes, gradas y canales con agua, como la piedra de Sayhuite.',
    [['sayhuite', 'Piedra de Sayhuite'], ['tallarin', 'Tallarín de casa'], ['intimpa', 'Intimpa'], ['cola-espina', 'Cola-espina de Apurímac']]),
  lugar('andahuaylas', 'Andahuaylas', 'Trenzado en lana, como las warakas, las paychas y las cintas del carnaval.',
    [['pacucha', 'Laguna de Pacucha'], ['puchero', 'Puchero'], ['llaulli', 'Flor de llaulli'], ['parihuana', 'Parihuana']]),
];
// Cusco primero, que es la casa; los demás por orden alfabético, para encontrarlos
SETS.sort((a, b) => Number(b.id === 'lug-set-cusco') - Number(a.id === 'lug-set-cusco') || a.name.localeCompare(b.name, 'es'));
/** Ciudades de afuera, con la técnica de allá y las mismas reglas. Viven en «Viajes». */
const AFUERA: Project[] = ([
  ['madrid', 'Madrid', 'Rótulo de vidrio dorado, como el de las tiendas castizas: pan de oro con sombra bermellón y esmaltes sobre negro, granate y verde.', [['metropolis', 'Metrópolis'], ['churros', 'Churros'], ['madrono', 'Madroño'], ['vencejo', 'Vencejo']]],
  ['venecia', 'Venecia', 'Vidrio de Murano: color plano con camisa de lattimo, ojos y flores de murrina, agua de filigrana y la rosetta en la unión.', [['gondola', 'Góndola'], ['saor', 'Sarde in saor'], ['carciofo', 'Carciofo violetto'], ['gabbiano', 'Gabbiano']]],
  ['londres', 'Londres', 'Cosido con botones de nácar sobre paño negro, como los trajes de los pearly kings and queens, los vendedores de los barrios de Londres.', [['puente', 'Tower Bridge'], ['fish-chips', 'Fish and chips'], ['platano', 'Plátano de Londres'], ['zorro', 'Zorro urbano']]],
  ['paris', 'París', 'Vitral de la Sainte-Chapelle: cada pedazo de vidrio con su plomo, sobre el enrejado azul y rojo, con la nave del escudo de la ciudad.', [['notre-dame', 'Notre-Dame'], ['croissant', 'Croissant'], ['castano', 'Castaño'], ['gorrion', 'Gorrión']]],
  ['barcelona', 'Barcelona', 'En trencadís, cerámica y vidrio rotos a golpes y asentados en mortero claro, como en la Casa Batlló y el Park Güell: la fachada de Gaudí, el pa amb tomàquet, la rosa de Sant Jordi y la cotorra.', [['batllo', 'Casa Batlló'], ['pa-amb-tomaquet', 'Pa amb tomàquet'], ['rosa', 'Rosa de Sant Jordi'], ['cotorra', 'Cotorra']]],
  /* EUROPA */
] as Parameters<typeof lugar>[]).map((x) => lugar(x[0], x[1], x[2], x[3], 'Viajes')).sort((a, b) => a.name.localeCompare(b.name, 'es'));
export default [...SETS, ...AFUERA].flatMap((p) => [p, conTitulo(p), enRedondo(p)]);
const esFoto = (template: string) => /-foto(-|$)/.test(template);
/** Cada ciudad con sus cuatro dibujos y las fotos que encajan con ellos, para las colecciones de viajes. */
const CIUDADES = [...SETS, ...AFUERA].map((p) => {
  const foto = `${p.id.replace('lug-set-', 'lug-')}-foto`;
  return {
    template: p.pieces[0].template, label: p.name.replace(', rompecabezas', ''),
    place: p.pieces.filter((x) => !esFoto(x.template)).map(({ template, label }) => ({ template, label })),
    abroad: p.occasion === 'Viajes',
    photos: [{ template: foto, label: 'Cuadrada' }, { template: `${foto}-izquierda`, label: 'Horizontal, 2 imanes', plus: `${foto}-derecha` }, { template: `${foto}-arriba`, label: 'Vertical, 2 imanes', plus: `${foto}-abajo` }],
  };
});
/** Puntos especiales: no son ciudades. Van con un solo dibujo, propio del sitio. */
const ESPECIALES = [['lug-huanca-santuario', 'Señor de Huanca'], ['lug-chalhuanca-parada', 'Chalhuanca']].map(([template, label]) => ({ template, label, place: [{ template, label }], photos: undefined, special: true, abroad: false }));
export const LUGARES = [...CIUDADES, ...ESPECIALES];
