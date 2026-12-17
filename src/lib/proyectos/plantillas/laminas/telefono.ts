import { telefono } from '../../../plumon/planos/telefono';
import { comoPlantilla } from './_plano';

// Un teléfono con sus vistas y dos detalles.
export default comoPlantilla(telefono, { order: 3, occasion: 'Programadores' });
