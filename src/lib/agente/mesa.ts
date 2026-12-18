// Donde trabajan las herramientas: el editor abierto en el navegador o, en la computadora, un archivo. Las herramientas no saben cuál.
import type { Asset } from '../botones/assets';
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
  /** Cambia la pieza abierta por `next`, en un solo paso de deshacer, y pasa lo común a las demás. */
  aplicar(next: Design, que: string): Promise<void> | void;
  /** Ancho entre alto de una imagen. */
  aspecto(l: Layer): number;
  /** El SVG de un dibujo de la biblioteca. */
  svg(a: Asset): Promise<string>;
  ver(o: { guias: boolean; ancho: number }): Promise<Vista>;
  /** Dirección del editor, para los enlaces. */
  base: string;
}
