import { camara } from '../../../plumon/planos/camara';
import { comoPlantilla } from './_plano';

// Una cámara con frente, lateral y vista superior, con cotas.
export default comoPlantilla(camara, { order: 2, occasion: 'Día del Padre' });
