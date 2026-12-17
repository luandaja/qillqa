import { portada } from '../../../plumon/planos/portada';
import { comoPlantilla } from './_plano';

// Una portada trapezoidal inca en alzado y planta.
export default comoPlantilla(portada, { order: 6, occasion: 'Día del Cusco' });
