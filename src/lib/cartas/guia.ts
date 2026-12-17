// Cómo se hace una carta: qué papel, qué ajuste de la Cricut y los pasos en Design Space, según cómo se arma.
// Texto puro. Las fuentes de cada dato están en docs/v2/cartas.md.
import type { Guide } from '../productos/guia';
import type { Size } from '../productos/catalogo';
import { ARMADOS, tapeteDe, type CartaOpts, type Pieza } from './armado';

const cm = (mm: number) => String(Math.round(mm) / 10).replace('.', ',');

/** Los pasos en Design Space: subir, separar, poner a cada capa su operación y fijarla a su pieza. */
const subir = (piezas: readonly Pieza[]) => [
  'En Design Space: «Upload» › «Upload Image», elige el SVG y súbelo. Llega a su medida en mm: no lo escales.',
  `Agrégalo al lienzo y «Ungroup» una vez: queda un grupo por pieza${piezas.length ? ` (${piezas.map((p) => p.id).join(', ')})` : ''}.`,
];
const MARCAR = 'En cada pieza, elige la capa «…-doblez» y en «Operation» ponle «Score». La Maker 5 marca con su Scoring Tool, que va en lugar de la cuchilla: la máquina te pide cambiarla.';
const DIBUJAR = 'La capa «…-trazos» (en «…-dibujar») va con «Operation» › «Pen» (o «Draw»): elige el plumón y su color.';
const FIJAR = 'Elige la pieza entera (contorno, ranuras, doblez y dibujo) y pulsa «Attach»: así todo se corta y se marca en su lugar. Repite con cada pieza.';
const DOBLAR = 'Dobla por las líneas marcadas con la plegadera. Cricut no se pone de acuerdo sobre de qué lado del surco doblar: prueba con un retazo de tu cartulina.';

/** En qué tapete va cada pieza; si alguna no entra, lo dice. */
function tapetes(piezas: readonly Pieza[]) {
  const por = piezas.map((p) => ({ p, t: tapeteDe(p) })), no = por.filter((x) => !x.t);
  if (no.length) return `${no.map((x) => `${x.p.label} (${cm(x.p.w)} × ${cm(x.p.h)} cm)`).join(', ')}: no entra en ningún tapete. Elige una medida más chica u otro armado.`;
  return por.map(({ p, t }) => `${p.label}: ${t!.label}`).join(' · ');
}

export function guiaCarta(size: Size, o: Required<CartaOpts>, tiene: { dibujo: boolean }, piezas: readonly Pieza[] = []): Guide {
  const medida = `${size.label}: cerrada mide ${cm(size.zones.frente.w)} × ${cm(size.zones.frente.h)} cm`;
  if (o.armado !== 'plana' && o.hecha) {
    return {
      facts: [
        ['Material', `${size.cricut ?? 'Tarjeta de inserción de Cricut'}: tapa con ranuras e inserto aparte.`],
        ['Cricut', '«Insert Card – Cardstock» en el Card Mat 2 × 2 (Maker y Explore, hasta 4 tarjetas iguales) o en el Card Mat de la Joy (R10, R20 y R30).'],
        ['Medida', medida],
      ],
      steps: [
        ...subir(piezas),
        'Solo sale el frente: déjalo en la medida de la tarjeta y, en «Make It», elige «On Card Mat».',
        'Mete la contratapa bajo el separador de plástico del Card Mat, con el doblez contra el borde y pegada arriba: así la cuchilla corta solo el frente.',
        ...(tiene.dibujo ? [`Después, el inserto, suelto en un tapete liviano. ${DIBUJAR}`] : []),
        'Saca con cuidado los pedacitos calados y traba las cuatro esquinas del inserto en las ranuras del frente: queda detrás del calado.',
      ],
    };
  }
  const steps = subir(piezas);
  if (o.doblez === 'marcar' && o.armado !== 'plana') steps.push(MARCAR);
  else if (o.armado !== 'plana') steps.push('Los dobleces ya vienen como punteado: se cortan con la cuchilla, no hace falta la punta de marcar.');
  if (tiene.dibujo) steps.push(DIBUJAR);
  steps.push(FIJAR, 'En «Make It», cada pieza va en su tapete: la tarjeta en uno, el inserto (u hoja) en otro, del color que se ve por el calado.');
  const tapa = o.armado === 'plana' ? 'Pon la cartulina con la cara de afuera hacia arriba.' : 'Pon la cartulina de la tarjeta con la cara de adentro hacia arriba: así la rebaba del corte y el surco del marcado quedan por dentro y el plumón escribe donde se lee.';
  steps.push(tapa);
  if (o.armado !== 'plana') steps.push(DOBLAR);
  if (o.armado === 'inserto') steps.push('Traba las cuatro esquinas del inserto en las ranuras en diagonal del frente, por dentro: se ve por el calado y se puede sacar y cambiar.');
  if (o.armado === 'pestana') steps.push('Cierra la carta, da la vuelta a la solapa por el borde abierto y mete la lengüeta en la ranura del frente.');
  if (o.armado === 'popup') steps.push('En la hoja, el tramo punteado del centro se dobla al revés: empuja la caja hacia adentro con la hoja a medio cerrar y aplasta. Al abrir, se levanta.', 'Mete la hoja doblada en la tapa y traba sus cuatro esquinas en las ranuras.');
  if (o.sobre) steps.push('Sobre: dobla los costados, luego la solapa de abajo, mete la carta y cierra con la de arriba: su lengüeta entra en la ranura.');
  return {
    facts: [
      ['Armado', ARMADOS[o.armado].hint],
      ['Material', o.armado === 'plana' ? 'Cartulina de 216 a 300 g.' : 'Tarjeta: cartulina de 216 a 270 g (80 a 100 lb). Inserto u hoja: de 120 a 216 g, del color que se ve por el calado.'],
      ['Cricut', '«Medium Cardstock – 80 lb (216 gsm)» o «Heavy Cardstock – 100 lb (270 gsm)», en el tapete azul (LightGrip) o el verde para la gruesa.'],
      ['Doblez', o.doblez === 'punteado' ? 'Punteado: guiones de corte de 2,5 mm con puentes de 1 mm. Pruébalo primero en un retazo.' : 'Marcado: Scoring Stylus (Explore y Maker hasta la 4), Scoring Tool (Maker 5) o Scoring Wheel (solo Maker; la doble para 100 lb o más).'],
      ['Medida', medida],
      ...(piezas.length ? [['Tapete', tapetes(piezas)] as [string, string]] : []),
    ],
    steps,
  };
}
