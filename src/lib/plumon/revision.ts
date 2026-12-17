// Lo que revisa el editor en una capa del plumón: letras que faltan, letra más chica de lo que la punta escribe sin
// empastarse, tinta que no se ve sobre la cartulina y letra de un trazo puesta a cortar. Solo datos, sin interfaz.
import type { Design, Layer, TextLayer } from '../botones/model';
import { contrast } from '../botones/color';
import { admiteDibujo, cartulinaDe, plumonDe, seDibuja } from './capa';
import { LETRAS_PLUMON, MAYUSCULA, ajustado, fuenteDe, trazosDeTexto } from './texto';
import type { Plumon } from './tipos';

const mm = (n: number) => String(Math.round(n * 10) / 10).replace('.', ',');

/**
 * Mayúscula más chica que escribe la punta sin que se empasten los huecos de la letra. En una «E» de un trazo los tres
 * palos dejan (alto − punta) / 2 entre sí: con 2,2 puntas de alto queda un hueco de 0,6 puntas, que todavía se lee
 * (con la de 1 mm, 2,2 mm; con una fina, 1,8 mm, para que se lea a ojo). Las cotas de las láminas van más grandes
 * (docs/v2/dibujo-con-plumon.md): eso es lo cómodo, no el mínimo. Una letra hueca (el borde de una fuente normal) pasa
 * dos veces por cada palo: necesita unas ocho puntas de alto.
 */
export const letraMinima = (p: Plumon, hueca = false) => (hueca ? Math.max(4, p.punta * 8) : Math.max(1.8, p.punta * 2.2));

const nombreDe = (l: Layer) => (l.type === 'text' ? `«${l.text.split('\n')[0].trim() || l.name}»` : `«${l.name}»`);
const etiquetaDe = (font: string) => LETRAS_PLUMON.find((f) => f.family === font)?.label.toLowerCase() ?? 'letra de un trazo';

export interface AvisoPlumon {
  text: string; /** `stop`: no sale; `warn`: sale, pero mal. */ level: 'stop' | 'warn';
  /** Letra más chica que el mínimo: quien junta los avisos de muchas capas los cuenta en uno (`juntarChicas`). */
  chica?: { cap: number; min: number; plumon: string; nombre: string };
}

/** Los avisos de una capa. `alto` = alto de la mayúscula de un texto de fuente normal (lo sabe quien mide la letra). */
export function avisosPlumon(d: Design, l: Layer, alto?: (l: TextLayer) => number): AvisoPlumon[] {
  const out: AvisoPlumon[] = [];
  const unTrazo = l.type === 'text' && Boolean(fuenteDe(l.font));
  if (l.type === 'text' && unTrazo) {
    const { faltan } = trazosDeTexto(l);
    if (faltan.length) out.push({ level: 'warn', text: `En ${nombreDe(l)} la ${etiquetaDe(l.font)} no tiene ${faltan.map((c) => `«${c}»`).join(', ')}: sale la más parecida o nada.` });
  }
  if (!admiteDibujo(d)) return out;
  if (!seDibuja(d, l)) {
    if (unTrazo) out.push({ level: 'warn', text: `${nombreDe(l)} es de una letra de un trazo: cortada, la cuchilla solo la raya. Ponla en «Dibujar con plumón».` });
    return out;
  }
  const pen = plumonDe(d, l), hueca = l.type === 'text' && !unTrazo;
  if (l.type === 'text') {
    const cap = unTrazo ? ajustado(l).size * MAYUSCULA : alto?.(l) ?? l.size * MAYUSCULA, min = letraMinima(pen, hueca);
    if (cap < min * 0.97) out.push({ level: 'warn', text: `${nombreDe(l)} mide ≈ ${mm(cap)} mm de alto. Con el ${pen.nombre}, mínimo ${mm(min)} mm${hueca ? ' (es letra hueca)' : ''}.`, chica: { cap, min, plumon: pen.nombre, nombre: nombreDe(l) } });
    if (hueca) out.push({ level: 'warn', text: `${nombreDe(l)} se dibuja por el borde de cada letra (letra hueca). Para escribirla de un trazo, elige una letra «Para plumón».` });
  }
  if (contrast(pen.tinta, cartulinaDe(d)) < 1.6) out.push({ level: 'warn', text: `El ${pen.nombre} casi no se ve sobre esta cartulina: ${nombreDe(l)} va a quedar escondido.` });
  return out;
}

/**
 * Muchas letras chicas (las etiquetas del cajetín de una lámina) en un solo aviso, que lleva a la más chica: si no, la
 * revisión se llena de lo mismo. Con dos o menos quedan como venían.
 */
export function juntarChicas<T extends AvisoPlumon & { layer?: string }>(avisos: T[]): (T | Omit<T, 'chica'>)[] {
  const chicas = avisos.filter((a) => a.chica);
  if (chicas.length <= 2) return avisos;
  const peor = chicas.reduce((a, b) => (b.chica!.cap < a.chica!.cap ? b : a)), { cap, min, plumon, nombre } = peor.chica!;
  const junto = { ...peor, chica: undefined, text: `${chicas.length} textos miden menos de ${mm(min)} mm de alto, el mínimo con el ${plumon} (el más chico, ${nombre}, ≈ ${mm(cap)} mm). Se pueden empastar.` };
  return [...avisos.filter((a) => !a.chica), junto];
}
