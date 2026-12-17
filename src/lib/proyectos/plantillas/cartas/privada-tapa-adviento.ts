import { text } from '../../../botones/templates/kit';
import { capa } from './_carta';
import { tapaAdviento as A } from './_dibujos-privados';
// PRIVADA (src/privados.json): solo aparece con `pnpm dev`, como su página. privada-*.ts no entra al sitio publicado.
// La tapa del calendario de adviento (antes /tapa-adviento/): vinil dorado sobre una tapa verde de 30 × 18 cm,
// en cuatro sectores de 15 × 9. Nada cruza las uniones (x 150 mm, y 90 mm). Los dos textos se cambian.
const ORO = '#cfa449';
const letra = { font: 'JetBrains Mono', weight: 700, size: 18.9, color: ORO };
export default { order: 3, id: 'carta-tapa-adviento', name: 'Tapa del calendario de adviento', style: 'Gráfico', occasion: 'Navidad', product: 'carta', zone: 'frente', size: 'tapa', tech: 'vinil', base: '#2f5d4a',
  make: () => ({ layers: [
    ...capa('Guirnalda con moño', ORO, A.d['guirnalda-wallata']),
    text('<Wallata>', { ...letra, name: 'Texto <Wallata>', x: -75, y: -26.5, maxW: 102 }),
    ...capa('Guirnalda de muérdago', ORO, A.d['guirnalda-amor']),
    text('Te Amo', { ...letra, name: 'Texto Te Amo', x: 59.8, y: -26.5, maxW: 68.24 }),
    ...capa('Corazón', ORO, A.d.corazon), ...capa('Escena del Cusco', ORO, A.d['escena-cusco']), ...capa('Escena de Lima', ORO, A.d['escena-lima']),
    ...capa('Marcos de despeje', ORO, A.d.marcos),
  ] }) };
