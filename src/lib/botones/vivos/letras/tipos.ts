// Qué tiene que saber hacer una letra que se dibuja sola. Para un estilo nuevo: su archivo aquí y su nombre en `index.ts`.

/** `box` es fijo (lo da la caja): la palabra se acomoda adentro. `k` = cuánto se achicó la letra, para que el hilo se achique igual. */
export interface Trazo { d: string; box: [number, number]; k: number; holes?: boolean }
export interface Estilo {
  /** Las capas que puede pintar de una misma palabra: el hilo, su sombra, su brillo. */
  partes: readonly string[];
  /** Cuántas letras admite como mucho. */
  max: number;
  /** ¿Tiene dibujo para esta letra? */
  sabe(c: string): boolean;
  /** `caja`: lo que hay para la palabra, en casillas o en alturas de letra según el estilo. Menos de 8000 caracteres por parte. */
  dibuja(text: string, parte: string, caja: readonly [number, number], aire?: number): Trazo;
}
