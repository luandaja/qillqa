// Londres, fauna: el zorro rojo, que vive en los barrios y los parques de la ciudad. De perfil y al trote, como se le ve cruzar la calle
// de noche. Se cuentan: dos orejas en punta, hocico largo con la nariz oscura, cuatro patas de media negra (dos adelante, dos atrás,
// una levantada al trote) y la cola tupida con la punta blanca. El pelo va en nácar rosado; el pecho y la barbilla, en crema.
import { bg } from '../../../botones/templates/kit';
import { cerrada, conUnion, curva, NACAR, ovalo, PANO, pano, type Pt } from './_nacar';
import { pie } from './_pie';
import { enRedondo } from './_redondo';

const dibujo = () => {
  const p = pano();
  const zorro = cerrada(
    [-19.3, -6.0, 1], [-17.4, -8.1], [-15.2, -10.2], [-15.6, -11.6, 1], [-15.6, -19.4, 1], [-11.4, -13.3, 1], [-9.6, -19.0, 1], [-7.0, -11.2, 1],
    [-5, -9.6], [2, -9.1], [7.4, -8.7], [12, -9.6], [16.2, -8.9], [18.9, -6.0, 1], [17.6, -2.6], [13.6, -1.7], [10.6, -2.8], [8.7, -4.6, 1],
    [8.9, -2.0], [8.2, 1.0, 1], [4, 1.3], [-2, 0.9], [-6.6, 1.5, 1], [-9.4, -0.6], [-12.0, -3.2], [-15.0, -4.6], [-17.6, -5.0]);
  const pecho = cerrada([-17.3, -5.5, 1], [-14.8, -5.2], [-12.0, -3.9], [-9.4, -1.3], [-7.2, 0.7, 1], [-7.0, -2.6], [-9.2, -5.6], [-12.4, -7.1], [-15.4, -7.0]);
  const punta = cerrada([12.9, -9.5, 1], [16.2, -8.9], [18.9, -6.0, 1], [17.6, -2.6], [12.9, -1.75, 1], [12.3, -5.6]);
  const ojo: Pt = [-13.8, -8.8], ronda = ovalo(ojo[0], ojo[1], 1.45, 1.35, 20);
  // el ojo: botón ahumado con su vuelta de paño; la nariz y el adentro de las orejas, también ahumados
  p.hilera('Zorro', 'blanco', 1.2, zorro, { cierra: true }).tine(-19.3, -6.0, 'ahumado', 'Ojo y nariz');
  p.boton('Ojo y nariz', 'ahumado', 1.65, ...ojo);
  const orejas = [cerrada([-15.6, -11.6, 1], [-15.6, -19.4, 1], [-11.4, -13.3, 1]), cerrada([-11.4, -13.3, 1], [-9.6, -19.0, 1], [-7.0, -11.2, 1])];
  for (const o of orejas) p.rellena('Orejas', 'ahumado', 0.85, o, { orilla: 0.72 });
  // patas: una hilera de media negra cada una; la de adelante, levantada al trote
  for (const pata of [[[-6.0, 2.2], [-7.0, 6.2], [-8.0, 10.2]], [[-3.8, 2.0], [-1.8, 4.8], [-0.2, 7.2], [-0.9, 8.5]], [[5.0, 2.4], [6.0, 6.0], [4.4, 10.2]], [[7.6, 2.0], [9.8, 5.2], [9.6, 10.2]]] as Pt[][]) {
    // la pata arranca pegada al botón del vientre, y ese botón ya es de la media
    const [x0, y0] = pata[0], vientre = Math.max(...zorro.filter(([x]) => Math.abs(x - x0) < 0.8).map(([, y]) => y));
    pata[0] = [x0, vientre + 1.4]; p.tine(x0, vientre, 'ahumado', 'Patas');
    p.hilera('Patas', 'ahumado', 1.45, curva(...pata), { aire: 0.14 });
  }
  p.rellena('Pecho', 'crema', 0.95, pecho, { orilla: 0.15 });
  p.rellena('Cola', 'blanco', 0.95, punta, { orilla: 0.78, filas: true });
  p.rellena('Zorro', 'rosa', 0.95, zorro, { orilla: 0.78, menos: [pecho, punta, ronda, ...orejas] });
  return p.capas();
};

export default enRedondo({ order: 40, id: 'lug-londres-zorro', name: 'Londres, zorro urbano', style: 'Lugares', occasion: 'Viajes', fits: ['square'],
  make: () => ({ bg: bg({ a: PANO.negro }), layers: conUnion(dibujo(), pie('Zorro urbano', NACAR.blanco, { esquina: 'arriba-derecha' })) }) });
