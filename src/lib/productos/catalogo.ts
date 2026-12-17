// Qué se puede diseñar: producto → medidas → zonas, con la técnica de cada uno. Un producto nuevo es una entrada aquí
// (y su escena en `lib/mockups`). El botón y el imán viven en `botones/config` (formas con corte y doblez propios).
// Medidas aproximadas (mm): la guía pide confirmarlas con wincha antes de cortar.

export type ProductId = 'polo' | 'gorro' | 'tomatodo' | 'auto' | 'sticker' | 'carta' | 'lamina';
export type TechId = 'textil' | 'impreso' | 'vinil' | 'exterior' | 'adhesivo' | 'calado' | 'plumon';

/** Dónde va el diseño: tamaño y centro en mm desde el origen de la escena (ver generadores/mockups/README.md). */
export interface Zone {
  w: number; h: number; x: number; y: number;
  /** Grados en que se pega girado (el nombre del tomatodo se lee de abajo hacia arriba). */
  rot?: number;
  /** Malla de la escena si no es la principal. */
  mesh?: string;
  /** Color de lo que hay detrás si no es el del producto (el vidrio de la luneta). */
  ground?: string;
  /** Se mide desde su borde de arriba (el cuello, el alerón): si crece, crece hacia abajo. Si no, desde el centro. */
  top?: true;
}
export interface Size {
  id: string; label: string;
  /** Ancho real de referencia de la escena (pecho, diámetro, panel, luneta o auto), por malla. */
  ref: { main: number } & Record<string, number>;
  zones: Record<string, Zone>;
  /** Escena por zona si no es la del producto. */
  scene: Record<string, string>;
  /** A medida: la de fábrica de la que sale (su escena, escalada). Ver `superficies` y `medidas`. */
  from?: string;
  /** A medida y guardada con nombre: su id en «Tus medidas». */
  own?: string;
  /** Carta: el nombre de la tarjeta ya hecha de Cricut con esta medida. */
  cricut?: string;
}
/** La medida del producto que se puede cambiar a mano: es `ref.main` (las demás referencias crecen igual). */
export interface Measure {
  label: string;
  /** Cómo medirla. */
  how: string;
  /** Cuánto del ancho de la medida puede ocupar una zona (si no está girada ni en otra malla). */
  room: number;
}
export interface Product {
  id: ProductId; label: string; plural: string;
  /** Nombre de la vista puesta: «En el polo». */
  worn: string;
  /** «Nuevo polo», «Nueva pegatina»… */
  fresh: string;
  /** Pieza suelta que se corta por el contorno de su dibujo: el área es solo hasta dónde llega. `colors` son los de su borde. */
  contour?: true;
  sizeLabel: string;
  /** La medida ya dice qué producto es («Trucker», «Geely Coolray»): arriba se muestra sola. */
  sizeAlone?: boolean;
  /** La de referencia, si no es la primera. */
  defaultSize?: string;
  /** La medida del producto que se cambia a mano; sin ella solo se cambia el área (un sticker). */
  measure?: Measure;
  zones: Record<string, string>;
  sizes: Size[];
  /** Técnicas posibles; la primera es la de siempre. */
  techs: TechId[];
  colorLabel: string;
  colors: readonly (readonly [hex: string, label: string])[];
}

/** Reglas por técnica: lo que revisa el editor. `cap` = mayúscula mínima (mm); `line` = trazo mínimo; `inks` = colores. */
export interface Tech {
  label: string; short: string; cap: number; line: number; inks: number;
  /** Solo colores planos: ni fotos, ni degradados, ni transparencias. */
  flat: boolean;
  /** Se corta en espejo. */
  mirror: boolean;
}
export const TECHS: Record<TechId, Tech> = {
  textil: { label: 'Vinil textil (HTV)', short: 'Vinil textil', cap: 6, line: 1.2, inks: 2, flat: true, mirror: true },
  impreso: { label: 'Impreso (DTF o sublimación)', short: 'Impreso', cap: 3, line: 0.4, inks: 99, flat: false, mirror: false },
  vinil: { label: 'Vinil permanente', short: 'Vinil', cap: 6, line: 0.8, inks: 2, flat: true, mirror: false },
  exterior: { label: 'Vinil para exterior', short: 'Vinil exterior', cap: 20, line: 2.5, inks: 2, flat: true, mirror: false },
  adhesivo: { label: 'Papel o vinil adhesivo imprimible', short: 'Sticker', cap: 2, line: 0.3, inks: 99, flat: false, mirror: false },
  // lo que se dibuja en la carta se corta: deja ver el inserto. Los colores son los del inserto (ver lib/cartas)
  calado: { label: 'Cartulina calada', short: 'Calado', cap: 5, line: 1, inks: 99, flat: true, mirror: false },
  // la lámina la dibuja el plumón: el mínimo de la letra y de la línea depende de la punta (lo revisa lib/plumon/revision)
  plumon: { label: 'Dibujo con plumón', short: 'Plumón', cap: 2.2, line: 0.3, inks: 99, flat: true, mirror: false },
};

/** Viniles de color parejo que se consiguen siempre. */
export const VINYLS = {
  blanco: '#f8f8f6', negro: '#161616', dorado: '#cfa449', plata: '#b9bcc1', rojo: '#c3242f', rosado: '#ef8fb1',
  naranja: '#ea7b2e', amarillo: '#f3d23b', verde: '#1f8a4c', menta: '#9ed8c3', azul: '#2763b3', marino: '#1f2b4d',
  morado: '#6a3d9a', marron: '#6b4a32',
} as const;

const centered = (w: number, h: number, top: number): Zone => ({ w, h, x: 0, y: top + h / 2, top: true });
const shirt = (id: string, label: string, chest: number, front: [number, number], badge: number, back: [number, number], kid = false): Size => ({
  id, label, ref: { main: chest },
  zones: {
    frente: centered(...front, kid ? 50 : 75),
    // pecho izquierdo de quien lo usa: a la derecha en la vista de frente
    pecho: { w: badge, h: badge, x: 0.2 * chest, y: (kid ? 40 : 55) + badge / 2, top: true },
    espalda: centered(...back, kid ? 50 : 60),
  },
  scene: { frente: 'polo-frente', pecho: 'polo-frente', espalda: 'polo-espalda' },
});
const cap = (id: string, label: string, scene: string, panel: number, w: number, h: number): Size => ({
  id, label, ref: { main: panel }, zones: { frente: { w, h, x: 0, y: 0 } }, scene: { frente: scene },
});
const cup = (id: string, label: string, scene: string, diameter: number, front: [number, number], name: [number, number]): Size => ({
  id, label, ref: { main: diameter },
  zones: { frente: { w: front[0], h: front[1], x: 0, y: 0 }, nombre: { w: name[0], h: name[1], x: 0, y: 0, rot: -90 } },
  scene: { frente: scene, nombre: scene },
});
const sticker = (id: string, label: string, mm: number): Size => ({
  id, label, ref: { main: mm }, zones: { contorno: { w: mm, h: mm, x: 0, y: 0 } }, scene: {},
});
/** Una carta: el frente y el interior miden lo mismo (la carta cerrada). `cricut`: hay tarjeta ya hecha de esa medida. */
const card = (id: string, label: string, w: number, h: number, cricut?: string): Size => ({
  id, label, ref: { main: w }, zones: { frente: { w, h, x: 0, y: 0 }, interior: { w, h, x: 0, y: 0 } }, scene: {}, ...(cricut ? { cricut } : {}),
});
/** Una hoja de cartulina que dibuja el plumón (y, si cabe en el tapete, también corta). */
const sheet = (id: string, label: string, w: number, h: number): Size => ({ id, label, ref: { main: w }, zones: { hoja: { w, h, x: 0, y: 0 } }, scene: {} });
const GLASS = '#30383c';
/** `glass` = luneta [ancho abajo, alto al centro siguiendo el vidrio, que en el sedán va muy echado]. */
const car = (id: string, label: string, scene: string, width: number, glass: [number, number], band: [number, number], corner: number, bumper: [number, number]): Size => ({
  id, label, ref: { main: glass[0], parachoques: width, maletera: width },
  zones: {
    // más abajo del alerón, que le haría sombra
    banda: { w: band[0], h: band[1], x: 0, y: -glass[1] + 85 + band[1] / 2, ground: GLASS, top: true },
    esquina: { w: corner, h: corner, x: glass[0] * 0.3, y: -glass[1] * 0.5, ground: GLASS },
    // al otro lado, pegada al borde de abajo: queda fuera del recorrido del limpiaparabrisas
    baja: { w: 110, h: 110, x: -glass[0] * 0.415, y: -90, ground: GLASS },
    // del lado contrario a donde las marcas ponen el nombre del modelo
    maletera: { w: 260, h: 90, x: -width * 0.22, y: 0, mesh: 'maletera' },
    parachoques: { w: bumper[0], h: bumper[1], x: 0, y: 0, mesh: 'parachoques' },
    lado: { w: 260, h: 80, x: -width * 0.23, y: 0, mesh: 'parachoques' },
  },
  scene: { banda: scene, esquina: scene, baja: scene, maletera: scene, parachoques: scene, lado: scene },
});

export const PRODUCTS: Record<ProductId, Product> = {
  polo: {
    id: 'polo', label: 'Polo', plural: 'Polos', worn: 'En el polo', defaultSize: 'm', fresh: 'Nuevo polo', sizeLabel: 'Talla', techs: ['textil', 'impreso'],
    measure: { label: 'Pecho', how: 'De axila a axila, con el polo estirado sobre la mesa.', room: 0.8 },
    zones: { frente: 'Frente', pecho: 'Pecho', espalda: 'Espalda' },
    sizes: [
      shirt('s', 'S', 470, [230, 280], 90, [260, 330]),
      shirt('m', 'M', 500, [250, 300], 90, [280, 360]),
      shirt('l', 'L', 530, [270, 320], 95, [300, 380]),
      shirt('xl', 'XL', 560, [290, 340], 100, [310, 400]),
      shirt('n8', 'Niño 8', 380, [180, 220], 70, [200, 250], true),
      shirt('n12', 'Niño 12', 420, [200, 250], 80, [230, 290], true),
    ],
    colorLabel: 'Color del polo',
    colors: [['#f4f2ec', 'Blanco'], ['#24272b', 'Negro'], ['#8e9399', 'Gris'], ['#1f3b6e', 'Azul'], ['#b3202a', 'Rojo'], ['#e9b9c4', 'Rosado'], ['#2f5d4a', 'Verde'], ['#d9c7a3', 'Arena']],
  },
  gorro: {
    id: 'gorro', label: 'Gorro', plural: 'Gorros', worn: 'En el gorro', sizeAlone: true, fresh: 'Nuevo gorro', sizeLabel: 'Tipo', techs: ['textil', 'impreso'],
    measure: { label: 'Ancho del frente', how: 'De costura a costura, por delante y siguiendo la curva.', room: 0.9 },
    zones: { frente: 'Frente' },
    sizes: [
      cap('gorra', 'Gorra', 'gorro-gorra', 170, 100, 55),
      cap('trucker', 'Trucker', 'gorro-trucker', 170, 110, 60),
      cap('nino', 'Gorra de niño', 'gorro-gorra', 150, 85, 45),
      cap('bucket', 'Pescador', 'gorro-bucket', 170, 90, 40),
    ],
    colorLabel: 'Color del gorro',
    colors: [['#24272b', 'Negro'], ['#f4f2ec', 'Blanco'], ['#1f3b6e', 'Azul'], ['#c9b48a', 'Beige'], ['#b3202a', 'Rojo'], ['#2f5d4a', 'Verde']],
  },
  tomatodo: {
    id: 'tomatodo', label: 'Tomatodo', plural: 'Tomatodos', worn: 'En el tomatodo', sizeAlone: true, fresh: 'Nuevo tomatodo', sizeLabel: 'Modelo', techs: ['vinil'],
    // de frente se ve media vuelta: π/2 del diámetro
    measure: { label: 'Diámetro', how: 'Donde va el diseño: la vuelta con una wincha, entre 3,14.', room: 1.55 },
    zones: { frente: 'Frente', nombre: 'Nombre' },
    sizes: [
      cup('q40', 'Con asa, 40 oz', 'tomatodo-asa', 94.5, [76, 110], [130, 30]),
      cup('q30', 'Con asa, 30 oz', 'tomatodo-asa', 90, [70, 95], [115, 28]),
      cup('ice', 'Botella, 30 oz', 'tomatodo-ice', 92, [76, 120], [140, 30]),
      cup('recto', 'Recto, 750 ml', 'tomatodo-recto', 73, [60, 150], [160, 25]),
    ],
    colorLabel: 'Color del vaso',
    colors: [['#9ec7c0', 'Menta'], ['#e8a3b5', 'Rosado'], ['#f3efe6', 'Crema'], ['#2a2c30', 'Negro'], ['#3d5a80', 'Azul'], ['#b9a5cf', 'Lila'], ['#c9ccd1', 'Acero']],
  },
  auto: {
    id: 'auto', label: 'Auto', plural: 'Autos', worn: 'En el auto', sizeAlone: true, defaultSize: 'coolray', fresh: 'Nuevo vinil de auto', sizeLabel: 'Modelo', techs: ['exterior'],
    measure: { label: 'Ancho de la luneta', how: 'Por abajo, de borde a borde del vidrio, sin la franja negra.', room: 1 },
    zones: { banda: 'Luneta', esquina: 'Esquina derecha', baja: 'Esquina izquierda', maletera: 'Maletera', parachoques: 'Parachoques', lado: 'Parachoques, a un lado' },
    sizes: [
      car('coolray', 'Geely Coolray', 'auto-suv', 1800, [1080, 370], [580, 100], 150, [300, 90]),
      car('gx3', 'Geely GX3 Pro', 'auto-suv', 1760, [1050, 360], [560, 100], 150, [280, 90]),
      // 4510 × 1865 × 1650 mm: luneta como la del Azkarra, un poco más ancha
      car('cityray', 'Geely Cityray', 'auto-suv', 1865, [1110, 380], [600, 110], 160, [300, 90]),
      car('azkarra', 'Geely Azkarra', 'auto-suv', 1831, [1100, 375], [600, 110], 160, [300, 90]),
      car('okavango', 'Geely Okavango', 'auto-suv', 1900, [1140, 390], [620, 110], 160, [320, 100]),
      car('emgrand', 'Geely Emgrand', 'auto-sedan', 1820, [1150, 535], [600, 90], 140, [300, 90]),
      // las lunetas son estimadas por el ancho y la forma de atrás: la guía pide medirlas
      // Bronco de 4 puertas: su luneta es más alta, pero el alto solo ubica la banda y la esquina, y la escena es la de la SUV:
      // con la proporción de la escena caen en el vidrio. La llanta de repuesto va en la puerta, no en la luneta
      car('bronco', 'Ford Bronco', 'auto-suv', 1928, [1020, 350], [560, 100], 150, [280, 80]),
      car('cx3', 'Mazda CX-3', 'auto-suv', 1765, [1000, 340], [540, 95], 140, [280, 85]),
      car('rav4', 'Toyota RAV4', 'auto-suv', 1855, [1120, 390], [600, 110], 160, [300, 90]),
    ],
    colorLabel: 'Color del auto',
    colors: [['#e9eaec', 'Blanco'], ['#a9adb3', 'Plata'], ['#25282d', 'Negro'], ['#8f1d27', 'Rojo'], ['#27446f', 'Azul'], ['#5d6167', 'Gris']],
  },
  sticker: {
    id: 'sticker', label: 'Sticker', plural: 'Stickers', worn: '', defaultSize: 'm', fresh: 'Nuevo sticker', contour: true, sizeLabel: 'Tamaño', techs: ['adhesivo'],
    zones: { contorno: 'Al contorno' },
    sizes: [sticker('s', '4 cm', 40), sticker('m', '6 cm', 60), sticker('l', '9 cm', 90), sticker('xl', '14 cm', 140)],
    colorLabel: 'Color del borde',
    colors: [['#ffffff', 'Blanco']],
  },
  // medidas de la carta cerrada; las de Cricut, de sus fichas (docs/v2/cartas.md)
  carta: {
    id: 'carta', label: 'Carta', plural: 'Cartas', worn: '', defaultSize: 'r20', fresh: 'Nueva carta', sizeLabel: 'Medida', techs: ['calado', 'vinil'],
    zones: { frente: 'Frente', interior: 'Interior' },
    sizes: [
      card('r10', 'R10', 88.9, 124.5, 'Insert Cards R10'),
      card('r20', 'R20 · A2', 108, 139.7, 'Insert Cards R20'),
      card('r30', 'R30 · A6', 114.3, 158.8, 'Insert Cards R30'),
      card('r40', 'R40', 120.7, 167.6, 'Insert Cards R40'),
      card('s40', 'S40', 120.7, 120.7, 'Insert Cards S40'),
      card('a7', 'A7 (5 × 7 in)', 127, 177.8),
      card('a9', 'A9', 139.7, 215.9),
      card('cuadrada', 'Cuadrada 14 cm', 140, 140),
      card('postal', 'Postal 10 × 15', 101.6, 152.4),
      card('tapa', 'Tapa 30 × 18', 300, 180),
    ],
    colorLabel: 'Color de la cartulina',
    colors: [['#f4f2ec', 'Blanco'], ['#18211d', 'Negro'], ['#e9b9c4', 'Rosado'], ['#b3202a', 'Rojo'], ['#2f5d4a', 'Verde'], ['#1f3b6e', 'Azul'], ['#d9c7a3', 'Kraft'], ['#f3d23b', 'Amarillo']],
  },
  // hojas de las láminas de plumón (blueprints, dedicatorias, cuadros): docs/v2/dibujo-con-plumon.md
  lamina: {
    id: 'lamina', label: 'Lámina', plural: 'Láminas', worn: '', defaultSize: 'a5h', fresh: 'Nueva lámina', sizeLabel: 'Hoja', techs: ['plumon'],
    zones: { hoja: 'Hoja' },
    sizes: [
      sheet('a5h', 'A5 horizontal', 210, 148), sheet('a5v', 'A5 vertical', 148, 210),
      sheet('a4h', 'A4 horizontal', 297, 210), sheet('a4v', 'A4 vertical', 210, 297),
      sheet('a6h', 'A6 horizontal', 148, 105), sheet('a6v', 'A6 vertical', 105, 148),
    ],
    colorLabel: 'Color de la cartulina',
    // el azul del cianotipo y el marino van con gel blanco; las claras, con el fino negro
    colors: [['#1d4f91', 'Azul cianotipo'], ['#1c2b47', 'Azul marino'], ['#18211d', 'Negro'], ['#2f5d4a', 'Verde'], ['#8f1d27', 'Vino'], ['#f4f2ec', 'Blanco'], ['#f3ede0', 'Crema'], ['#d9c7a3', 'Kraft']],
  },
};
export const PRODUCT_IDS = Object.keys(PRODUCTS) as ProductId[];
