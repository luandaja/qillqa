import { letra } from '../../../botones/templates/kit';
// una sola soga: la cola de la g se va para atrás, hace un nudo y subraya la palabra
const hilo = { stroke: 3.4, strokeColor: '#f8f8f6' };
export default { order: 10, id: 'amor-sv-gorro-contigo', name: 'Contigo', style: 'Manuscrito', occasion: 'San Valentín', product: 'gorro', zone: 'frente', base: '#24272b',
  make: () => ({ layers: letra('soga', 'Contigo', { rotulo: 'Palabra', caja: [7.9, 3.8], paso: 12.2, x: 0, y: 2.5 }, [
    ['palabra', { name: 'Palabra', ...hilo }], ['nudo', { name: 'Nudo', ...hilo }], ['punto', { name: 'Punto', ...hilo, stroke: 4.6 }]]) }) };
