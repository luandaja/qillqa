// Majeño: los arrieros que traían el aguardiente de Majes, en Arequipa, con sus recuas de mulas (IRA-PUCP). Máscara de pasta
// alegre, rosada o anaranjada, de ojos claros saltones, bigote engominado y piocha (fotos del IRA); sombrero de paja, saco de
// cuero, chalina de viaje, y la botella en alto (Andina 2015).
import { H, curva, danza, gota, n, par, punto, puno, rostro, sim, sombrero, traje, type Lienzo } from './_paucartambo';

const CUERO = '#7d4b2a', CUERO_OSCURO = '#52301a', PAJA = '#e8c37a', PAJA_OSCURA = '#b48d45';

export default danza({
  id: 'majeno', nombre: 'Majeño', orden: 7, que: 'Arrieros del aguardiente', fondo: 2,
  dibujo: (l) => {
    traje(l, { ropa: CUERO, sombra: CUERO_OSCURO, oro: '#a7744a', cuello: H.blanco, pecho: (l) => {
      // las solapas del saco, la corbata y la chalina de viaje
      l.pinta('Solapas', CUERO_OSCURO, par((s) => curva(sim([[0.6, 3.6], [4.2, 1.8], [6.4, 3.4], [3.6, 12.6, 1], [1.8, 12.6, 1]], s))));
      l.pinta('Corbata', H.granate, curva([[-0.8, 3.2], [0.8, 3.2], [1.2, 9.6], [0, 11], [-1.2, 9.6]]));
      l.pinta('Chalina', H.crema, curva([[-6.2, 2], [-3.4, 4.8], [-2.4, 12.6, 1], [-5.2, 12.6, 1], [-6.6, 5]]));
      l.raya('Chalina, listas', H.granate, 0.35, ...[6, 8, 10].map((y) => `M${n(-6.4 + (y - 5) * 0.07)} ${n(y)}h${n(2.9)}`));
      l.pinta('Chalina, fleco', H.crema, ...Array.from({ length: 5 }, (_, i) => `M${n(-5.2 + i * 0.6)} 12.5h0.3v1.3h-0.3Z`));
    } });
    rostro(l, { tecnica: 'pasta', piel: '#f3a585', sombra: '#d67f62', ojos: { iris: '#6fb0d8', forma: 'saltones' }, cejas: { color: H.negro, forma: 'gruesa' }, nariz: 'larga', boca: 'sonrisa', chapas: '#e5645c', bigote: { color: H.negro, forma: 'engominado' }, piocha: H.negro, filo: '#b0644c', y0: -10.6, y1: 2.6 });
    sombrero(l, { y: -9.6, ala: 11.6, copa: 5.6, alto: 5.6, color: PAJA, sombra: PAJA_OSCURA, cinta: H.negro, paja: true, hundida: true });
    // la botella en alto
    l.pinta('Botella', '#2e6b3c', curva([[13.4, -6.2], [15.6, -6.2], [15.8, 1.4, 1], [13.2, 1.4, 1]]), curva([[14, -6.2], [14.1, -9.4, 1], [14.9, -9.4, 1], [15, -6.2]]));
    l.pinta('Botella, brillo', '#7cb38a', gota([13.9, 0.4], [13.9, -5.2], 0.35));
    l.pinta('Botella, etiqueta', H.crema, 'M13.3 -3.6H15.7V-1.2H13.3Z');
    l.pinta('Botella, corcho', H.cafe, 'M14.05 -10.4h0.9v1.1h-0.9Z');
    l.pinta('Brazo', CUERO, curva([[12.6, 0.6], [16.4, 0.6], [17.8, 8, 1], [14.6, 9.4, 1]]));
    puno(l, 14.5, 0.4);
  },
});
