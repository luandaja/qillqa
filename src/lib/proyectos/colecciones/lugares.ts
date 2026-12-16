import type { Project } from '../proyecto';

/** Un lugar en cuatro piezas (turismo, gastronomía, flora y fauna), dibujadas con la técnica de ahí. */
const lugar = (id: string, nombre: string, about: string, piezas: readonly (readonly [tema: string, label: string])[]): Project => ({
  id: `lug-set-${id}`, name: `${nombre} en cuatro`, occasion: 'Lugares del Perú', kind: 'set', about,
  pieces: piezas.map(([tema, label]) => ({ template: `lug-${id}-${tema}`, label })),
});

export default [
  lugar('cusco', 'Cusco', 'Tejido en cuadrícula, un cuadro por hilo, como se diagrama el pallay: los apus, el sol y el maíz en franjas de lana.',
    [['turismo', 'La Compañía'], ['maiz', 'Choclo'], ['qantu', 'Qantu'], ['puma', 'Puma']]),
  lugar('nazca', 'Nazca', 'Dos geoglifos trazados sobre la pampa y dos cuencos pintados a pincel, con las tierras de la cerámica nasca.',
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
  lugar('ayacucho', 'Ayacucho', 'Como un retablo: cajón con puertas, pisos llenos de figuras y flores pintadas de una sola pincelada.',
    [['arco', 'Arco del Triunfo'], ['puca-picante', 'Puca picante'], ['tuna', 'Tuna y cochinilla'], ['vicuna', 'Vicuña']]),
  lugar('iquitos', 'Iquitos', 'Pintado sobre llanchama, la corteza batida de la selva, con negro de huito, rojo de achiote y verde de hoja.',
    [['casa-de-fierro', 'Casa de Fierro'], ['juane', 'Juane'], ['victoria', 'Victoria regia'], ['paiche', 'Paiche']]),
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
] satisfies Project[];
