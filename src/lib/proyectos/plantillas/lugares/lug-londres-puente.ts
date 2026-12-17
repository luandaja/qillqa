// Londres, turismo: Tower Bridge de frente, cosido como la espalda de un saco perlado. Se cuentan: dos torres, cada una con su arco
// apuntado sobre la calzada, dos ventanas altas, dos torrecillas en las esquinas y el techo en punta; entre las torres, las dos pasarelas
// altas, que se ven como una sola viga de celosía, y abajo las dos báscula cerradas; a los lados, las cadenas que bajan a la orilla.
// Piedra en nácar crema, techos ahumados y el fierro en azulado, que es como está pintado el puente.
import { bg } from '../../../botones/templates/kit';
import { caja, conUnion, curva, espejo, NACAR, PANO, pano, type Pt } from './_nacar';
import { pie } from './_pie';
import { enRedondo } from './_redondo';

const dibujo = () => {
  const p = pano();
  for (const s of [-1, 1]) {
    const X = (x: number) => s * x, T = (f: Pt[]) => (s > 0 ? f : espejo(f));
    // la torre: hilera blanca de contorno, relleno crema y el paño de las ventanas sin botón
    const torre = T(caja(5.7, -12.2, 13.3, 3.6));
    const arco: Pt[] = T([[8.25, 4.4], [8.25, 0.6], [8.6, -0.4], [9.5, -1.3], [10.4, -0.4], [10.75, 0.6], [10.75, 4.4]]);
    p.hilera('Torres', 'blanco', 1.25, torre, { cierra: true });
    // las ventanas altas, de nácar oscuro
    const ventanas = [7.75, 11.25].map((x) => { p.hilera('Ventanas', 'ahumado', 1.0, [[X(x), -8.6], [X(x), -4.4]]); return caja(X(x) - 0.5, -9.1, X(x) + 0.5, -3.9); });
    p.rellena('Torres', 'crema', 0.9, torre, { orilla: 0.8, menos: [arco, ...ventanas] });
    // remate: cornisa, torrecillas en las esquinas y techo en punta con su aguja
    for (const x of [6.1, 12.9]) { p.hilera('Torrecillas', 'blanco', 1.15, [[X(x), -13.4], [X(x), -16.0]]); p.boton('Torrecillas', 'ahumado', 0.9, X(x), -17.1); }
    p.hilera('Techos', 'ahumado', 1.05, T([[7.6, -13.3], [9.5, -18.4], [11.4, -13.3]]));
    p.rellena('Techos', 'ahumado', 0.9, T([[7.4, -12.9], [9.5, -18.5], [11.6, -12.9]]), { orilla: 0.45 });
    p.boton('Techos', 'blanco', 1.0, X(9.5), -19.55);
    // pilar en el agua
    p.rellena('Pilares', 'ahumado', 1.0, T(caja(5.2, 4.4, 13.8, 8.6)));
    // cadena de la orilla y la calzada de ese lado
    p.hilera('Fierro', 'azul', 1.15, T(curva([14.2, -9.2], [15.3, -5.5], [16.6, -2.6], [18.0, -0.6])));
    p.hilera('Fierro', 'azul', 1.0, T([[14.3, 2.9], [18.0, 2.9]]));
    for (const [x, y0] of [[15.5, -4.6], [16.9, -1.9]] as const) p.hilera('Fierro', 'blanco', 0.7, [[X(x), y0 + 1.1], [X(x), 2.0]], { mira: true });
  }
  // pasarelas altas: dos cordones y la celosía en zigzag
  p.hilera('Pasarelas', 'azul', 1.1, [[-4.45, -11.3], [4.45, -11.3]]).hilera('Pasarelas', 'azul', 1.1, [[-4.45, -7.6], [4.45, -7.6]]);
  p.hilera('Pasarelas', 'blanco', 0.8, [[-4.5, -8.6], [-3.0, -10.3], [-1.5, -8.6], [0, -10.3], [1.5, -8.6], [3.0, -10.3], [4.5, -8.6]], { mira: true });
  // báscula cerrada, con la baranda
  p.hilera('Báscula', 'azul', 1.15, [[-4.45, 2.9], [4.45, 2.9]]).hilera('Báscula', 'blanco', 0.8, [[-4.3, 1.6], [4.3, 1.6]]);
  // el Támesis
  for (const [y, k] of [[9.3, 0], [11.0, 1]] as const) p.hilera('Támesis', k ? 'azul' : 'blanco', 0.95, Array.from({ length: 41 }, (_, i): Pt => { const x = -20 + i; return [x, y + Math.sin(x * 0.9 + k * 1.6) * 0.32]; }), { mira: true });
  return p.capas();
};

export default enRedondo({ order: 40, id: 'lug-londres-puente', name: 'Londres, Tower Bridge', style: 'Lugares', occasion: 'Viajes', fits: ['square'],
  make: () => ({ bg: bg({ a: PANO.marengo }), layers: conUnion(dibujo(), pie('Tower Bridge', NACAR.blanco)) }) });
