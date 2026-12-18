// El vocabulario: qué medidas, letras, figuras y campos hay. Todo sale de las mismas listas que usa el editor.
import { FRAMES, FRAME_GAPS, FRAME_WIDTH } from '../botones/frames';
import { MUESTRAS } from '../botones/muestras';
import { FIGURES, FIGURE_PARAMS, FONTS, MASKS, MODES, PATTERNS, PATTERNS_C, SCRIPT_FONTS } from '../botones/model';
import { MIN_PHOTO, MIN_SCRIPT, MIN_TEXT } from '../botones/templates/engine';
import { PRODUCTS, TECHS } from '../productos/catalogo';
import { faceBox, shapeOf, type SurfaceId } from '../productos/superficies';
import { LETRAS_PLUMON } from '../plumon/texto';
import { OPS_CAPA } from '../plumon/capa';
import { PLUMONES } from '../plumon/tipos';
import { CAMPOS, CAMPOS_FONDO } from './campos';
import { MEDIDAS, OPERACIONES } from './cambios';
import type { Obj } from './fallas';
import { medida } from './resumen';

const etiquetas = (o: Record<string, { label: string } | string>) => Object.fromEntries(Object.entries(o).map(([k, v]) => [k, typeof v === 'string' ? v : v.label]));

export const REGLAS: readonly string[] = [
  'Todo se mide en mm desde el centro de la pieza: x crece a la derecha, y crece hacia abajo. «size» de un texto es el alto de su renglón; una mayúscula mide cerca de 0,7 de eso. «x» e «y» son el centro de la capa: en un texto, la mitad de su renglón. «rot» va en grados, como las agujas del reloj.',
  'El ancho de un texto es más o menos letras × size × 0,6 (0,45 en una letra angosta como Anton). Si puede cambiar, pon «maxW»: la letra se achica sola hasta caber.',
  'En un botón, lo que pasa de «se_ve» se dobla hacia atrás: ahí solo va fondo. Deja 2 mm libres entre el borde y los textos.',
  `Letra: mínimo ${MIN_TEXT} mm de «size» (${MIN_SCRIPT} en las manuscritas: ${[...SCRIPT_FONTS].join(', ')}). Foto: un hueco de ${MIN_PHOTO} mm o más.`,
  'En un botón de 25 mm cabe una sola idea: un dibujo o una palabra corta.',
  'Un polo, un vaso o un vinil se cortan por color: fondo «none», colores lisos y pocos (opciones «medidas» dice cuántos). Lo del mismo color que se toca sale de una sola pieza.',
  'Un sticker se corta siguiendo el dibujo, o con forma fija si le pones «corte».',
  'Las fotos las pone la persona: deja el hueco y dile cuál va.',
  'Parte de una plantilla si hay una que se parezca: ya trae la jerarquía y los tamaños probados.',
];

export const TEMAS: Record<string, { es: string; da: () => unknown }> = {
  reglas: { es: 'Cómo se mide y qué cuidar en cada producto', da: () => REGLAS },
  operaciones: { es: 'Qué operaciones acepta «cambiar», con un ejemplo de cada una', da: () => Object.fromEntries(Object.entries(OPERACIONES).map(([k, o]) => [k, { es: o.es, lleva: o.lleva, ejemplo: o.ejemplo }])) },
  campos: { es: 'Qué campos se cambian en cada tipo de capa, y en el fondo', da: campos },
  medidas: { es: 'Productos, sus medidas en mm, técnicas y colores', da: medidas },
  letras: { es: 'Tipos de letra y sus pesos', da: () => ({ letras: FONTS.map((f) => ({ font: f.family, pesos: f.weights, ...(SCRIPT_FONTS.has(f.family) ? { manuscrita: true } : {}) })), de_un_trazo: { para: 'lo que la Cricut dibuja con plumón: láminas y el interior de una carta', font: LETRAS_PLUMON.map((f) => f.family) } }) },
  figuras: { es: 'Figuras, formas del hueco de foto y modos de la foto', da: () => ({ figure: etiquetas(FIGURES), con_puntas: FIGURE_PARAMS, 'mask.shape': etiquetas(MASKS), 'filter.mode': etiquetas(MODES), muestra: MUESTRAS }) },
  tejidos: { es: 'Motivos del fondo y del relleno', da: () => ({ pattern: etiquetas(PATTERNS), usan_un_tercer_color: PATTERNS_C }) },
  marcos: { es: 'Marcos de los botones', da: () => ({ ancho_en_mm: FRAME_WIDTH, gap: FRAME_GAPS, marcos: Object.fromEntries(Object.entries(FRAMES).map(([k, f]) => [k, { es: f.label, para: f.tags, deja_hueco_para_texto: Boolean(f.gap) }])) }) },
  plumones: { es: 'Plumones, para cartas y láminas', da: () => ({ op: etiquetas(OPS_CAPA), plumon: etiquetas(PLUMONES as unknown as Record<string, { label: string }>) }) },
};

function campos(): Obj {
  return {
    texto: CAMPOS.text, figura: CAMPOS.shape, imagen: CAMPOS.image, fondo: CAMPOS_FONDO,
    que_es: {
      curve: 'Curva del texto: 2000 / radio en mm. Positivo, arco hacia arriba (para la parte de arriba de un redondo); negativo, hacia abajo. 0 es recto. Para seguir el borde de arriba de un botón de 58 con radio 23: curve 87, y -23; abajo: curve -87, y 23. Ese radio pasa por la mitad de la letra; «y» es el punto más alto del arco (el más bajo, si es negativo)',
      filled: 'Figura con relleno (de fábrica, sí); false la deja solo con su borde', fill: 'Color del relleno de una figura', stroke: 'Borde de una figura, en mm', strokeColor: 'Color de ese borde', color: 'Color de un texto', text: 'Para otro renglón, un salto de línea (\\n)',
      maxW: 'Ancho máximo en mm: si el texto no cabe, la letra se achica sola', align: 'left | right: x pasa a ser ese borde. null lo centra', corner: 'Con curve, el texto dobla una esquina',
      outline: 'Borde de la letra en mm', shadow: 'Sombra clásica en mm; shadowX, shadowY y shadowBlur la afinan', gradient: 'true: degradado vertical de color (o fill) a fill2',
      surface: 'Relleno con motivo o degradado: {"kind": "pattern", "pattern": "tocapu", "b": "#f4cc2e", "tile": 6}', grain: 'Textura, de 0 a 1',
      mask: 'Forma del recorte: {"shape", "size" (ancho), "h", "x", "y", "stroke", "color"}. Al mover la capa el recorte va con ella', filter: '{"mode", "dark", "light", "bright", "contrast", "sat"}',
      illo: 'Colores de un dibujo de línea: {"line": "#…", "accent": {"kind": "solid", "a": "#…"}, "body": {"kind": "solid", "a": "#…"}}', tint: 'Color de un dibujo de una tinta (los que dicen que se tiñen)',
      op: 'cortar | dibujar, solo en cartas y láminas', plumon: 'Con qué plumón se dibuja (tema «plumones»)',
    },
    nota: 'Con null se quita un campo opcional. El id, las fotos, los candados y los datos vivos (rutas, QR) no se cambian desde aquí.',
  };
}

export const medidasDe = (producto: string): Obj => {
  const { botones, productos, nota } = medidas();
  return producto === 'boton' ? { botones } : { productos: productos.filter((p) => p.producto === producto), nota };
};
function medidas() {
  const botones = MEDIDAS.filter((m) => !m.includes(':')).map((m) => medida(m as SurfaceId));
  return {
    botones,
    productos: Object.values(PRODUCTS).map((p) => ({
      producto: p.id, es: p.label, id: `${p.id}:<medida>:<zona>`, tecnicas: p.techs.map((t) => ({ id: t, es: TECHS[t].label, letra_minima_mm: TECHS[t].cap, ...(TECHS[t].flat ? { colores_max: TECHS[t].inks } : {}) })),
      colores: Object.fromEntries(p.colors),
      medidas: p.sizes.map((s) => ({ medida: s.id, es: s.label, zonas: Object.fromEntries(Object.keys(p.zones).flatMap((z) => { const id = `${p.id}:${s.id}:${z}`; return MEDIDAS.includes(id) ? [[z, faceBox(shapeOf(id as SurfaceId)).map((v) => Math.round(v))]] : []; })) })),
    })),
    nota: 'Las zonas van en [ancho, alto] mm. Ejemplo de medida: polo:m:frente.',
  };
}
