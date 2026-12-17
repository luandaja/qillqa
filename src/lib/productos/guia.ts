// Cómo se hace cada producto: qué material, qué ajuste de la Cricut, dónde va y los pasos. Texto puro, sin interfaz.
import type { Area } from './superficies';
import { cmBox } from './superficies';
import { TECHS, type ProductId, type TechId } from './catalogo';

export interface Guide { facts: [label: string, value: string][]; steps: string[] }

const CRICUT: Record<TechId, string> = {
  textil: '«Everyday Iron-On», con espejo y lo brillante hacia el tapete.',
  impreso: 'No se corta: manda el PNG a imprimir (DTF) o a sublimar.',
  vinil: '«Premium Vinyl – Permanent», sin espejo.',
  exterior: '«Premium Vinyl – Permanent», sin espejo. Más de 29 cm: tapete de 12 × 24 in. Más de 59 cm: vinil para cortar sin tapete, o en dos partes.',
  adhesivo: '«Imprimir y cortar», con el material que diga tu papel adhesivo.',
  calado: '«Medium Cardstock – 80 lb» (216 g); con la tarjeta de Cricut, «Insert Card – Cardstock» en el Card Mat.',
};

type Where = Record<string, string>;
const PLACE: Record<ProductId, Where> = {
  polo: {
    frente: 'Centrado, con el borde de arriba a ≈ 7,5 cm del cuello (≈ 5 cm en talla de niño).',
    pecho: 'Al lado izquierdo de quien lo usa, a la altura de la axila.',
    espalda: 'Centrado, a ≈ 6 cm de la costura del cuello.',
  },
  gorro: { frente: 'Centrado en el frente, ≈ 1,5 cm sobre la visera.' },
  tomatodo: {
    frente: 'De frente, con el asa a la derecha, como en la imagen. Si es para una persona zurda, al otro lado.',
    nombre: 'En vertical, a un cuarto de vuelta del asa.',
  },
  auto: {
    banda: 'Arriba de la luneta, por fuera, sin tapar la vista del espejo ni la tercera luz de freno. Las normas peruanas restringen pegatinas en las lunas: confírmalo antes.',
    esquina: 'Abajo a la derecha de la luneta, por fuera y lejos del limpiaparabrisas. Las normas peruanas restringen pegatinas en las lunas: confírmalo antes.',
    baja: 'Abajo a la izquierda de la luneta, por fuera y pegada al borde, donde no llega el limpiaparabrisas. Las normas peruanas restringen pegatinas en las lunas: confírmalo antes.',
    maletera: 'En la chapa lisa, a la izquierda, entre la luneta y la placa. Marca la posición con cinta antes de pegar; no tapes la placa ni las luces.',
    lado: 'En la parte lisa y pintada, a la izquierda de la placa, no sobre plástico texturado.',
    parachoques: 'En la parte lisa y pintada, no sobre plástico texturado.',
  },
  sticker: { contorno: 'En algo liso, limpio y seco: laptop, cuaderno, caja, vidrio.' },
  carta: { frente: 'En la tapa de la carta, vista de afuera.', interior: 'Adentro, donde se escribe: en el inserto o en la contratapa.' },
};

/** Prepararlo y plancharlo con vinil textil. Los tiempos son de las guías de Cricut y Siser; manda la ficha del vinil. */
const IRON: Partial<Record<ProductId, string[]>> = {
  polo: [
    'Plancha el polo 5 segundos para quitarle la humedad.',
    'Presiona firme: EasyPress, ≈ 155 °C por 30 segundos; plancha transfer, 150 °C por 10 a 15. La ficha de tu vinil manda.',
    'Si hay un segundo color, fija el primero solo 2 segundos, pela, pon el otro y presiona completo.',
  ],
  gorro: [
    'Saca la banda interior, rellena el gorro con una horma o una toalla apretada y fija el diseño con cinta térmica.',
    'Plancha para gorros: nivel medio, 60 segundos, en movimiento y sin tocar la visera. Plancha plana pequeña: ≈ 150 °C por 15 segundos en cada parte.',
  ],
};
const WASH = 'Espera 24 horas y lávalo al revés, en agua fría, sin lejía ni suavizante.';
const STEPS: Record<TechId, (p: ProductId) => string[]> = {
  textil: (p) => ['Corta en espejo y retira el vinil que sobra, sin sacar el plástico.', ...(IRON[p] ?? []), 'Pela el plástico tibio o frío, según tu vinil; si se levanta, presiona 5 segundos más.', WASH],
  impreso: (p) => [
    'Descarga el PNG: sale sin fondo y a 300 dpi, del tamaño exacto.',
    'Mándalo a imprimir en DTF, o en sublimación si la tela es poliéster claro. Para sublimar se imprime en espejo: pídeselo a la imprenta.',
    ...(p === 'gorro' ? [IRON.gorro![0]] : []),
    'DTF: ≈ 160 °C por 10 a 15 segundos. Sublimación: 180 a 200 °C por 45 a 60 segundos, con papel protector. Confírmalo con quien imprime, y si se pela en frío o en caliente.',
    WASH,
  ],
  vinil: () => ['Limpia con alcohol isopropílico y deja secar.', 'Retira el vinil que sobra y pasa la cinta de transferencia con la espátula.', 'Levanta la cinta con el diseño, separando el papel a 45°.', 'Pega desde el centro hacia los lados, lejos del borde donde se toma. En la curva, haz cortes pequeños en la cinta.', 'Quita la cinta casi plana y espera 72 horas antes de lavarlo, siempre a mano.'],
  adhesivo: () => [
    'Imprime en papel o vinil adhesivo imprimible, según tu impresora (tinta o láser), y deja secar unos minutos.',
    'Si va a mojarse o a rozarse, pega encima un laminado transparente antes de cortar.',
    'Corta uno de prueba: la cuchilla debe pasar el sticker y no el papel de atrás. Si lo pasa, baja la presión.',
    'Dobla un poco el papel de atrás para despegarlo.',
  ],
  // los pasos de la carta dependen de cómo se arma: los da lib/cartas/guia
  calado: () => [],
  exterior: () => ['Limpia con alcohol. Pega desde los 10 °C, sin sol directo.', 'Retira el vinil que sobra y cubre el diseño con cinta de transferencia.', 'Fija el centro con cinta de pintor, levanta una mitad, pela y pega. Después la otra.', 'Pasa la espátula del centro hacia afuera.', 'Quita la cinta casi plana y no laves el auto por 48 horas.'],
};

export function guideFor({ product, zoneId, size, zone }: Area, tech: TechId): Guide {
  const t = TECHS[tech];
  return {
    facts: [
      ['Material', t.flat ? `${t.label}, hasta ${t.inks} colores.` : `${t.label}, todos los colores.`],
      ['Cricut', CRICUT[tech]],
      ['Dónde va', PLACE[product.id][zoneId]],
      ['Mide antes', `${size.label}: área de ≈ ${cmBox(zone)}. Confírmala con una wincha.`],
    ],
    steps: STEPS[tech](product.id),
  };
}
