import { caja, linea, pon, redonda, text } from '../_taller/_b';
import { justas } from '../_taller/_justa';
// cuenta kilómetros a medianoche: las tres primeras cifras ya están, y en la última ventana una sale por arriba y la otra entra
const B = '#f8f8f6', A = '#f3d23b', X = [-55.5, -18.5, 18.5, 55.5], c = { font: 'Bebas Neue', size: 62, maxW: 26 };
export default { order: 18, id: 'temp-an-auto-esquina-2', name: 'Odómetro', style: 'Gráfico', occasion: 'Año Nuevo', product: 'auto', zone: 'esquina', base: '#25282d',
  make: () => ({ layers: justas([
    linea('Ventana', B, 3, [...X.slice(0, 3).map((x) => redonda(x - 16, -31, 32, 62, 5)), redonda(X[3] - 16, -58, 32, 116, 5)]), pon('Raya del cambio', B, caja(X[3] - 16, -1.4, 32, 2.8)),
    ...['2', '0', '2'].map((t, i) => text(t, { ...c, name: `Cifra ${i + 1}`, color: B, x: X[i], y: 3 })),
    text('6', { ...c, name: 'Cifra que sale', color: B, x: X[3], y: -26 }), text('7', { ...c, name: 'Cifra que entra', color: A, x: X[3], y: 32 }),
  ]) }) };
