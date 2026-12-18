import type { Template } from '../../../botones/templates/kit';
import { completos } from '../../ajustes';
import { RECTA, VIAS, type Via } from '../../vias';
import { AJUSTES, viaje } from './_viaje';

const ajustes = { lista: AJUSTES, dice: 'ruta viaje road trip carretera parada ciudad bioma clima tramo kilómetros especial puente cañón', make: viaje };
const siempre = completos(ajustes);

// Una sola plantilla para todo un viaje: lo que cambia de un imán a otro se elige en el panel «Viaje»
export default {
  order: 7, id: 'col-ruta-viaje', name: 'Viaje a tu medida', style: 'Colección', occasion: 'Viajes', fits: ['square'], ajustes,
  make: () => viaje(siempre, RECTA),
  vias: Object.fromEntries((Object.keys(VIAS) as Via[]).filter((v) => v !== RECTA).map((v) => [v, () => viaje(siempre, v)])),
} satisfies Template;
