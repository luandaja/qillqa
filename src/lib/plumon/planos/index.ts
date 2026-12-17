// Láminas tipo plano. Una nueva: un archivo en esta carpeta que exporte un `Plano` y una línea aquí.
import { cohete } from './cohete';
import type { Plano } from './kit';
import { portada } from './portada';
import { sacsayhuaman } from './sacsayhuaman';
import { telefono } from './telefono';

export const PLANOS: Plano[] = [telefono, cohete, sacsayhuaman, portada];
