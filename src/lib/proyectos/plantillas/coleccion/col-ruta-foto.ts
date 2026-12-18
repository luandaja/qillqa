import type { Template } from '../../../botones/templates/kit';
import { completos, type Valores } from '../../ajustes';
import { RECTA, VIAS, type Via } from '../../vias';
import { AJUSTES, viaje } from './_viaje';

const DE = completos({ lista: AJUSTES }), de = (id: string) => AJUSTES.find((a) => a.id === id)!;
const make = (v: Valores, via: Via) => viaje({ ...DE, ...v, lleva: 'foto', paisaje: 'ninguno' }, via);
const ajustes = { lista: [de('camino'), de('ancho'), de('clima'), de('estilo')], titulo: 'Viaje: camino, clima y estilo', dice: 'ruta viaje road trip carretera pista foto sola sin paisaje limpia', make }, siempre = completos(ajustes);

// «Viaje a tu medida» en lo más simple: la foto entera y el camino
export default {
  order: 9, id: 'col-ruta-foto', name: 'Tu foto y la pista', style: 'Colección', occasion: 'Viajes', fits: ['square'], ajustes,
  make: () => make(siempre, RECTA),
  vias: Object.fromEntries((Object.keys(VIAS) as Via[]).filter((v) => v !== RECTA).map((v) => [v, () => make(siempre, v)])),
} satisfies Template;
