import { ruta } from '../../../botones/templates/kit';
import { CUSCO_QUILLABAMBA } from '../../../botones/vivos/ejemplos';
const B = '#f8f8f6', F = { font: 'Space Grotesk Variable', weight: 700, color: B };
// la altura de la carretera (4316 m, la del letrero del abra Málaga). Se escribe otro origen y destino y cambian el dibujo, los nombres y la altura; o se deja la ruta genérica
export default { order: 9, id: 'ami-auto-ruta-2', name: 'Nuestra ruta, subidas y bajadas', style: 'Tipográfico', occasion: 'Grupo de amigos', product: 'auto', zone: 'banda', base: '#25282d',
  make: () => { const r = ruta({ de: 'Cusco', a: 'Quillabamba', calculada: { ...CUSCO_QUILLABAMBA, altura: 4316 } }); return { layers: [
    r.linea('perfil', 548, 58, { stroke: 5, strokeColor: B, y: 12 }),
    r.texto('{origen}', { ...F, name: 'Origen', en: 'inicio', size: 31, x: -226, y: 33, maxW: 124 }), r.texto('{altura} m', { ...F, name: 'Altura', en: 'cima', size: 30, x: 2, y: -33, maxW: 130 }), r.texto('{destino}', { ...F, name: 'Destino', en: 'fin', size: 31, x: 182, y: -12, maxW: 190 }),
  ] }; } };
