// Donde trabajan las herramientas: el editor abierto en el navegador o, en la computadora, un archivo. Las herramientas no saben cuál.
import type { Asset } from '../botones/assets';
import type { FondoId } from '../botones/grupos';
import type { Design, Layer } from '../botones/model';
import type { AnyTemplate } from '../botones/templates/engine';
import type { Project } from '../proyectos/proyecto';

export interface Vista { /** Nada si la imagen se mira en la pantalla. */ png?: Uint8Array; ancho?: number; alto?: number; nota?: string }
export interface Mesa {
  plantillas: readonly AnyTemplate[];
  proyectos: readonly Project[];
  /** Las piezas de lo que está abierto, en orden; vacío si no hay nada. */
  piezas(): Design[];
  abierta(): Design | undefined;
  elegir(id: string): void;
  /** Abre algo nuevo sin perder lo anterior; puede responder dónde quedó. `tocado`: ya trae cambios (textos, colores, capas); si no, es solo mirar una plantilla. */
  abrir(piezas: Design[], tocado: boolean): Promise<string | void> | string | void;
  /** Cambia la pieza abierta por `next`, en un solo paso de deshacer, y pasa lo común a las demás. `otras`: piezas del mismo juego ya cambiadas, que entran en ese paso. */
  aplicar(next: Design, que: string, otras?: Design[]): Promise<void> | void;
  /** Ancho entre alto de una imagen. */
  aspecto(l: Layer): number;
  /** El SVG de un dibujo de la biblioteca. */
  svg(a: Asset): Promise<string>;
  ver(o: { guias: boolean; ancho: number; /** Todas las piezas, puestas como van a quedar. */ juego?: { columnas?: number; superficie?: FondoId } }): Promise<Vista>;
  /** Guarda todas las piezas en un archivo del editor, con el grupo ya puesto, y dice dónde. Una página no lo ofrece: ahí ya están abiertas. */
  archivo?(o: { columnas?: number; superficie?: FondoId }): Promise<string>;
  /** Dirección del editor, para los enlaces. */
  base: string;
}
