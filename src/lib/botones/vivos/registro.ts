// Qué tiene que saber hacer un dato vivo. Para uno nuevo: su tipo en `tipos.ts`, su objeto aquí abajo en `index.ts` y,
// si se edita, su grupo en `src/scripts/botones/vivos.ts`. Compartir, respaldar, escalar, deshacer y cortar ya funcionan.
import type { Design, ShapeLayer } from '../model';
import type { Vivo } from './tipos';

export interface Aviso { que: string; text: string }
/** Un texto con sus `{datos}` ya puestos. */
export type Dicho = (forma: string) => string;
/** Lectores para lo que viene de afuera: lo que no es del tipo esperado no pasa. */
export interface Lectores {
  num: (v: unknown, min: number, max: number) => number | undefined;
  str: (v: unknown, max: number) => string;
  obj: (v: unknown) => Record<string, unknown> | undefined;
}
export interface Tipo<V extends Vivo> {
  /** Resume todo lo que cambia el dibujo. Mientras dé lo mismo, la capa no se toca. */
  firma(l: ShapeLayer, v: V, minimo: number, dicho: Dicho): string;
  /** Rehace `l.drawing`. `minimo`: lo más fino que aguanta la técnica, en mm. */
  dibujar(l: ShapeLayer, v: V, minimo: number, dicho: Dicho): void;
  /** Corrige lo que la persona estiró de más (un QR siempre es cuadrado). */
  ajustar?(l: ShapeLayer): void;
  /** Lo que ofrece a los textos, por nombre, y con qué clave lo piden. */
  valores?(v: V): Record<string, string | undefined>;
  clave?(v: V): string;
  avisos?(l: ShapeLayer, v: V, d: Design, tecnica: { flat: boolean; line: number }, dicho: Dicho): Aviso[];
  limpiar(x: Record<string, unknown>, lee: Lectores): V | undefined;
}
