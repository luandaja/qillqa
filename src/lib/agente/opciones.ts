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
import { AJUSTES } from '../proyectos/plantillas/coleccion/_viaje';
import { MARCO } from '../proyectos/plantillas/coleccion/_marco';
import type { Ajuste } from '../proyectos/ajustes';
import { VIAS } from '../proyectos/vias';

const etiquetas = (o: Record<string, { label: string } | string>) => Object.fromEntries(Object.entries(o).map(([k, v]) => [k, typeof v === 'string' ? v : v.label]));
const etiquetasDe = (o: readonly { id: string; label: string }[]) => Object.fromEntries(o.map((x) => [x.id, x.label]));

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

/** Lo que conviene saber antes de diseñar. Sin esto, un agente adivina y sale algo que la persona no pidió. */
export const PREGUNTAS: readonly string[] = [
  'Antes de diseñar, pregunta lo que cambia el resultado y la persona no dijo. Todo en un solo mensaje, tres preguntas como mucho, cada una con dos a cuatro opciones y la que tú recomiendas. Lo que ya dijo no se vuelve a preguntar, y si contesta «como quieras», elige tú y dilo.',
  'Si son varias piezas: ¿dónde van a ir? En la refri, en un cuadro, en la mochila, en la laptop, o sueltas para regalar.',
  'Si son varias piezas: ¿cómo quedan juntas? Un cuadro o un rectángulo (2 × 2, 3 × 3, 4 × 3…), una fila, o separadas. El número sale de lo que la persona quiere contar: nunca recortes paradas para que entre en 3 × 3.',
  'Si es de un viaje: ¿cuenta una ruta, con una parada por lugar, o un solo lugar, con el letrero verde al centro y sus fotos alrededor?',
  'Si es de un viaje, una persona, una mascota o una fecha: ¿va a poner fotos suyas? ¿Cuántas, y echadas o paradas?',
  'Si es una sola pieza: ¿qué es (botón, sticker, polo…), para quién y qué tiene que decir?',
];
/** Cómo se arma un juego para que se vea como uno solo. */
export const JUEGOS: readonly string[] = [
  'Un juego se abre de una vez con «piezas», una por una y en orden: {"nombre": "…", "columnas": 3, "piezas": [{"plantilla": "…", "textos": {…}}, …]}.',
  'Cierra la forma: 4, 6, 8, 9, 12 o 15 piezas del mismo tamaño hacen un rectángulo completo. Una pieza suelta abajo se ve como un error: si falta una, suma otra foto.',
  'El dibujo de un lugar es solo de ese lugar. Si no hay uno del que te piden, no pongas el de otro que se parezca (un puente que ahí no existe): usa la foto de la persona o el bioma que de verdad hay ahí, y dile qué lugares no tienen dibujo.',
  'En un viaje o un recuerdo mandan las fotos: que al menos la mitad de las piezas las lleven.',
  'Un viaje entero sale de una sola plantilla, «col-ruta-viaje», que se configura pieza por pieza con «ajustes» (tema «viaje»): qué lleva, letrero, paisaje, túnel, clima, hora, camino, ancho, punto y estilo. Cada ciudad visitada lleva su parada, {"lleva": "nombre"}, con los textos Lugar, Distancia y Altura; entre paradas van las fotos, {"lleva": "foto"}, sin nombre porque se entiende por la parada de al lado. Se puede abrir con {"lleva": "titulo"}, en otro paisaje que la primera parada para que no se repita el dibujo. Si no sabes los kilómetros o la altura, deja ese texto vacío: el otro se centra solo. Un dato que la persona contó (cuántos días, cuánto frío, qué comieron) va en {"lleva": "dato"}, con los textos Dato, corto y en grande, y Qué es.',
  'En un viaje, pregunta o elige el clima de cada tramo por lo que de verdad pasó o suele pasar ahí: garúa en Lima, nevada en un abra, lluvia en la selva. El camino, su ancho, el punto de la parada y el estilo van iguales en todas; el punto rojo se quita con {"punto": "no"}; el letrero se elige en cada una: letra grande, el tablero verde de carretera (senal) o la flecha verde. El letrero solo, sin camino ni paisaje, es «col-letrero» (cuadrado o redondo) o «col-letrero-stk» (sticker). Para un imán por tramo en vez de uno por lugar, {"lleva": "tramo"}, con los textos Distancia y Tramo. Las «col-ruta-…» con nombre propio son de la colección «La ruta que sigue» y no calzan con esta: sus dibujos ya están aquí como paisajes.',
  `Los paisajes, por altura y por lo que crece ahí: costa (mar y desierto), lomas (neblina y amancaes), cactus (valles secos de la costa, de 500 a 2400 m), seco (ceibos y algarrobos del norte), manglar (Tumbes), andenes (sierra de 2500 a 3800 m), valle (chacras de flores), quenual (queñuales), puna (ichu, vicuñas y puya), laguna (bofedal y parihuanas), nevado, totoral (Titicaca), nubes (bosque de neblina, de 1500 a 2800 m), selva (selva alta) y aguajal (selva baja).`,
  'Los especiales son un sitio o una cosa en particular: nazca, paracas, oasis (Huacachina), soga (el puente de ichu de Q’eswachaka), volcan, abra, canon, catarata y los puentes colgante, arco, fierro y piedra. Úsalos solo si eso de verdad está en el viaje. En los puentes colgante, arco y fierro el camino es el tablero cuando va de lado a lado («izq-der»); con fierro va bien {"camino": "tren"}.',
  'Si en el tramo hay un túnel de verdad, ponlo con «tunel» sobre el paisaje de ahí: roca (picado a mano, como los del Cañón del Pato), piedra (arco de sillares) o concreto (Carpish, Punta Olímpica). El cerro toma la roca y las plantas del paisaje. En una pieza con foto y camino de costado, usa piedra o concreto: el de roca queda bajo y sus ventanas parecen arcos. No va en los puentes ni en el recorrido «aba-der».',
  'Para un solo lugar, o si la persona quiere el nombre en grande: el letrero verde entero al medio y el camino alrededor. Con «columnas», pon las piezas en el orden en que se leen, de izquierda a derecha y de arriba abajo: las del borde, «col-ruta-viaje» con foto y una o dos con dato; las de adentro, sin camino: «col-letrero» con {"medida": "square"} al centro y, si sobran casillas, «col-letrero-dato» con {"medida": "square"}. El camino da la vuelta solo. Va desde 3 × 3; con columnas y filas impares (3 × 3, 5 × 3, 3 × 5) el letrero queda justo al medio. Ya armado: proyecto «col-letrero-fotos», «col-letrero-fotos-5x3» o «col-letrero-fotos-3x5».',
  'Si la persona quiere su foto limpia, sin plantas ni cerros: {"lleva": "foto", "paisaje": "ninguno"}, o la plantilla «col-ruta-foto», que es solo la foto y el camino.',
  'Para enmarcar todas las fotos con un solo marco, que va solo por el borde de afuera: «col-marco-foto» en todas, con «columnas» y un rectángulo completo; cada pieza recibe sola los lados que le tocan. El marco, su color y su ancho (tema «marco_de_juego») van iguales en todas. Adentro puede ir otra cosa, como «col-letrero» con {"medida": "square"}. Con {"camino": "asfalto"} (o trocha, tren, piedra) en todas, una carretera rodea lo del medio, sin paisajes: va desde 3 × 3. Un dato del viaje va en {"lleva": "dato"}, con los textos Dato y Qué es. El letrero, la carretera, el marco y los datos ya armados: proyecto «col-marco-letrero», «col-marco-letrero-5x3» o «col-marco-letrero-3x5». Hay otros con marco para cada ocasión (boda, pareja, mascota, amigos, graduación, cumpleaños, carrera, avión, tren, caminata): búscalos en proyectos con «marco». Ya armado: proyecto «col-marco-fotos», «col-marco-fotos-2x2», «col-marco-fotos-3x2» o «col-marco-fotos-4x3».',
  'Con «columnas», la carretera da la vuelta sola y pasa de una pieza a la otra: escribe las piezas en el orden del viaje. No hace falta que sea un cuadro: una fila o un rectángulo largo también van.',
  'No inventes datos (kilómetros, alturas, fechas): búscalos o pregúntalos, y di cuáles son aproximados.',
  'Mira el juego entero antes de entregarlo («ver» con juego: true), no solo cada pieza.',
];

const deLista = (lista: readonly Ajuste[]) => Object.fromEntries(lista.map((a) => [a.id, { es: a.label, opciones: etiquetasDe(a.opciones), si_no_se_dice: a.opciones[0].id, ...(a.todas ? { igual_en_todas: true } : {}), ...(a.salvo ? { no_va_en: a.salvo } : {}) }]));
export const TEMAS: Record<string, { es: string; da: () => unknown }> = {
  reglas: { es: 'Cómo se mide y qué cuidar en cada producto', da: () => REGLAS },
  preguntas: { es: 'Qué preguntarle a la persona antes de diseñar', da: () => PREGUNTAS },
  juegos: { es: 'Cómo armar varias piezas que van juntas', da: () => JUEGOS },
  viaje: { es: 'Opciones de «col-ruta-viaje»: qué lleva, letrero, paisaje, túnel, clima, camino, punto, estilo y recorrido', da: () => ({ ajustes: deLista(AJUSTES), via: etiquetas(VIAS) }) },
  marco_de_juego: { es: 'Opciones de «col-marco-foto»: un solo marco que da la vuelta a todas las piezas, con foto o dato y, si se quiere, una carretera alrededor del medio', da: () => ({ ajustes: deLista(MARCO) }) },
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
