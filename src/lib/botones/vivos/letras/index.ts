import { INICIALES, RENGLON } from './cruz';
import { CORDONCILLO, LENTEJUELAS, SOGA } from './hilo';
import { FAJA, TELAR } from './tejida';
import type { Estilo } from './tipos';

export type { Estilo, Trazo } from './tipos';
/** Los nombres se guardan en los diseños: no se cambian. */
export const ESTILOS = { 'cruz-iniciales': INICIALES, 'cruz-renglon': RENGLON, telar: TELAR, faja: FAJA, cordoncillo: CORDONCILLO, lentejuelas: LENTEJUELAS, soga: SOGA } satisfies Record<string, Estilo>;
export type EstiloId = keyof typeof ESTILOS;
export const estiloDe = (id: string): Estilo | undefined => (Object.hasOwn(ESTILOS, id) ? ESTILOS[id as EstiloId] : undefined);
