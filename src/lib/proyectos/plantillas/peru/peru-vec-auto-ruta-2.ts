import { ruta } from '../../../botones/templates/kit';
import { CUSCO_QUILLABAMBA } from '../../../botones/vivos/ejemplos';
const B = '#f8f8f6', F = { font: 'Bebas Neue', size: 31, spacing: 1, color: B };
// la carretera de verdad vista desde arriba, con sus km; se calcula para cualquier origen y destino, o se deja genérica
export default { order: 43, id: 'peru-vec-auto-ruta-2', name: 'De ruta, con sus kilómetros', style: 'Ilustrado', occasion: 'Para el auto', product: 'auto', zone: 'esquina', base: '#27446f',
  make: () => { const r = ruta({ de: 'Cusco', a: 'Quillabamba', calculada: CUSCO_QUILLABAMBA }); return { layers: [
    r.linea('planta', 124, 76, { stroke: 5.5, strokeColor: B, puntas: true, x: 4, y: -1 }),
    r.texto('{destino}', { ...F, name: 'Destino', en: 'fin', x: 0, y: -57, maxW: 144 }), r.texto('{origen}', { ...F, name: 'Origen', en: 'inicio', x: 36, y: 60, maxW: 73 }),
    r.texto('{km} km', { ...F, name: 'Kilómetros', x: -36, y: 33, maxW: 72 }),
  ] }; } };
