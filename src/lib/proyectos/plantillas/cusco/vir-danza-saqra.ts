// Saqra: los diablillos que tientan a la Virgen y a la procesión, y que se esconden en los techos y balcones (Instituto Riva-Agüero,
// PUCP); huyen ante la Virgen y no la miran a los ojos (Andina 2015; La República 2019). Máscara de pasta roja, entre diablo y
// animal, con cuernos de cabra, orejas en punta, ojos saltones y colmillos; peluca de colores (fotos del IRA; Andina). Aquí, asomado
// sobre las tejas de un techo.
import { H, curva, danza, gota, hoja, n, par, pincelada, punto, rostro, sim, type Lienzo } from './_paucartambo';

const TEJA = '#b8522c', TEJA_OSCURA = '#7e3219';
/** Cuerno de cabra retorcido: sale de la frente, sube y se vuelve hacia afuera. */
const cuerno = (s: 1 | -1) => pincelada(([[2.2, -11.6, 1.8], [3.8, -15.2, 1.5], [6.6, -17.6, 1.1], [9.6, -16.8, 0.7], [10.8, -14.4, 0.15]] as const).map(([x, y, w]) => [s * x, y, w] as const));

export default danza({
  id: 'saqra', nombre: 'Saqra', orden: 4, que: 'Diablillos en el techo', fondo: 3,
  dibujo: (l) => {
    // la peluca de colores, en mechones
    const MECHONES = [H.amarillo, H.verde, H.fucsia, H.celeste, H.naranja];
    for (let i = 0; i < 15; i++) { const a = Math.PI * (0.98 + (i / 14) * 1.04), x = Math.cos(a) * 7.4, y = -5.6 + Math.sin(a) * 7.6; l.pinta(`Peluca ${(i % 5) + 1}`, MECHONES[i % 5], gota([x * 0.5, y * 0.6 - 3], [x * 1.22, y * 1.06 + 2.8], 2.1, (i < 7 ? -1 : 1) * 0.6)); }
    l.pinta('Cuernos', H.crema, cuerno(1), cuerno(-1));
    l.raya('Cuernos, anillos', '#b9a57d', 0.25, ...[1, -1].flatMap((s) => [[3.2, -13.6], [4.6, -15.8], [6.6, -17]].map(([x, y]) => `M${n(s * (x - 0.8))} ${n(y + 0.5)}l${n(s * 1.4)} -0.9`)));
    // orejas en punta
    l.pinta('Orejas', '#b01e22', par((s) => curva(sim([[5.2, -7.6], [9.6, -10.6, 1], [7.4, -5.4], [5.4, -4.8]], s))));
    rostro(l, { tecnica: 'pasta', piel: '#cf2329', sombra: '#9c151b', ojos: { iris: H.amarillo, forma: 'saltones', parpado: H.negro }, cejas: { color: H.negro, forma: 'gruesa' }, nariz: 'ganchuda', boca: 'sonrisa', filo: '#7a1015', y0: -12.4, y1: 2.8, ancho: 5.6 });
    // colmillos y lengua
    l.pinta('Colmillos', H.blanco, par((s) => curva(sim([[1.2, 0.7], [1.9, 0.7], [1.55, 2.4, 1]], s))));
    // el techo: tejas de barro en hileras, que tapan los hombros; las manos se agarran del borde
    for (let f = 0; f < 3; f++) for (let i = -6; i <= 6; i++) {
      const x = i * 3.4 + (f % 2 ? 1.7 : 0), y = 4.2 + f * 2.8;
      l.pinta('Tejas', TEJA, curva([[x - 1.7, y], [x, y - 0.6], [x + 1.7, y], [x + 1.6, y + 3.2, 1], [x - 1.6, y + 3.2, 1]]));
      l.raya('Tejas, filo', TEJA_OSCURA, 0.25, curva([[x - 1.6, y + 3.1], [x - 1.7, y], [x, y - 0.6], [x + 1.7, y]], true));
    }
    l.pinta('Manos', '#cf2329', par((s) => curva(sim([[6.2, 3.6], [8.6, 3], [10.4, 3.6], [10.8, 5.2], [9.6, 5.4], [8, 5.6], [6.6, 5.2]], s))));
    l.raya('Manos, uñas', H.crema, 0.3, par((s) => [7.4, 8.6, 9.8].map((x) => `M${n(s * x)} 5.3l0 0.9`).join('')));
  },
});
