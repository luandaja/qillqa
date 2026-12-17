import { cohete } from '../../../plumon/planos/cohete';
import { comoPlantilla } from './_plano';

// Un lanzador de dos etapas: elevación, vista inferior, cofia y tobera.
export default comoPlantilla(cohete, { order: 4, occasion: 'Día del Niño' });
