// Láminas tipo plano. Una nueva: un archivo en esta carpeta que exporte un `Plano` y una línea aquí.
import { camara } from './camara';
import { cantalloc } from './cantalloc';
import { cohete } from './cohete';
import { cumbemayo } from './cumbemayo';
import type { Plano } from './kit';
import { portada } from './portada';
import { sacsayhuaman } from './sacsayhuaman';
import { telefono } from './telefono';

export const PLANOS: Plano[] = [telefono, camara, cohete, sacsayhuaman, portada, cantalloc, cumbemayo];
