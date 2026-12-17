// Datos vivos: una capa que se redibuja sola a partir de un dato (una ruta, un QR). Lo que se ve es siempre un `drawing`
// o un `text` de los de toda la vida: una versión que no conozca `vivo` muestra y corta lo mismo, solo que fijo.

/** Un lugar con su nombre tal como se escribió. */
export interface Lugar { name: string; lat?: number; lon?: number }
/** Lo que se trajo de internet, ya reducido. Va dentro del diseño: se abre sin conexión y viaja al compartirlo. */
export interface Calculada {
  de: Lugar; a: Lugar; km: number;
  /** Altura máxima en metros. Sin ella, el servicio de altura no respondió: hay planta pero no perfil. */
  altura?: number;
  /** El camino desde arriba, con el norte arriba: x, y, x, y… en enteros; el lado mayor mide 1000. */
  planta: number[];
  /** Metros sobre el mar, a distancias iguales del origen al destino. */
  perfil?: number[];
}
export interface DatosRuta {
  modo: 'generica' | 'calculada';
  /** Los de la ruta genérica: los escribe la persona (o no van). */
  de: Lugar; a: Lugar; km?: number; altura?: number;
  /** Se guarda aunque se use la genérica: volver a ella no necesita internet. */
  calculada?: Calculada;
}
export type DibujoRuta = 'planta' | 'perfil';

interface Base {
  /** Con qué se dibujó la última vez: si al recalcularla da lo mismo, la capa no se toca. */
  dice?: string;
}
/** La línea del camino. Varias capas con la misma `clave` muestran la misma ruta (planta y perfil, por ejemplo). */
export interface VivoRuta extends Base { tipo: 'ruta'; clave: string; dibujo: DibujoRuta; /** Un punto en la salida y otro en la llegada. */ puntas?: boolean; datos: DatosRuta }
/** `text`: lo que dice el código. `{nombre}` se cambia por el texto de la capa con ese `dato`. */
export interface VivoQR extends Base { tipo: 'qr'; text: string }
/** Un texto que sale de un dato vivo: «{km} km». Si la persona lo cambió (`text` ya no es lo escrito), no se pisa. */
export interface VivoDato extends Base {
  tipo: 'dato'; de: string; forma: string; text: string; mayus?: boolean;
  /** Junto a qué punto del dibujo va, para acomodarlo cuando el dibujo cambia. */
  en?: Ancla;
  /** Está escondido porque falta el dato, no porque la persona lo ocultó. */
  falta?: boolean;
}
/** Una palabra que se dibuja sola (bordada, tejida, de hilo). Las capas con la misma `clave` salen de la misma palabra: el hilo, su sombra, su brillo. */
export interface VivoLetra extends Base {
  tipo: 'letra'; clave: string; text: string;
  /** Cómo se llama lo que se escribe: «Iniciales», «Fecha». */
  rotulo: string;
  /** Un nombre de `letras/index.ts` y cuál de sus capas es. */
  estilo: string; parte: string;
  /** El sitio que tiene la palabra, en las unidades del estilo. Una larga se achica para caber. */
  caja: [number, number];
  /** Lo que deja libre cada puntada, en parte de la casilla. */
  aire?: number;
  /** Cuánto está achicada ahora (1 si falta): el grueso del hilo la sigue. */
  k?: number;
  /** La que da los avisos, para que no salgan una vez por capa. */
  primera?: true;
}
export type Ancla = 'inicio' | 'fin' | 'cima';
export type Vivo = VivoRuta | VivoQR | VivoDato | VivoLetra;
