import { cada, curva, lleva, pon, poly, type Nodo } from '../_taller/_b';
import { justas } from '../_taller/_justa';
const M = '#6a3d9a', G = [5, -6, 3, -4, 7, -5, 2, -7, 5, -3, 6, -4];
const uva: Nodo[] = [[-1, 0], [-0.78, -0.74], [0, -1], [0.78, -0.74], [1, 0], [0.78, 0.74], [0, 1], [-0.78, 0.74]], luz: Nodo[] = [[-0.74, -0.1], [-0.6, -0.48], [-0.2, -0.66], [-0.34, -0.34], [-0.5, 0]];
const mordida: Nodo[] = [[-1, 0], [-0.78, -0.74], [-0.2, -0.98, 1], [-0.16, -0.5], [0.16, -0.4, 1], [0.22, 0], [0.62, 0.02, 1], [0.72, 0.3], [0.94, 0.36, 1], [0.7, 0.8], [0, 1], [-0.78, 0.74]];
export default { order: 13, id: 'temp-an-tomatodo-uvas-2', name: 'Brocheta de doce', style: 'Gráfico', occasion: 'Año Nuevo', product: 'tomatodo', zone: 'frente', base: '#f3efe6',
  make: () => ({ layers: justas([ pon('Palito', '#1f8a4c', poly([[-1.1, -52.4], [0, -55], [1.1, -52.4], [1.1, 55], [-1.1, 55]])),
    pon('Uvas', M, cada(12, (i) => { const y = -45 + i * 8.5, f = (p: Nodo[]) => curva(lleva(p, i % 2 ? 0.8 : -0.8, y, 4.3, G[i], 1.85)); return f(i ? uva : mordida) + f(luz); }), { holes: true }) ]) }) };
