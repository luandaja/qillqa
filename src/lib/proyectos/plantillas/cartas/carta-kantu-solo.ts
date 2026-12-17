import { capa } from './_carta';
import { arbolKantu as A } from './_dibujos';
// el árbol en una sola pieza (antes /arbol-kantu/), a su medida de siempre: no conviene achicarlo de 85 %.
// Las cantutas van separadas por líneas de 1 mm.
export default { order: 2, id: 'carta-kantu-solo', name: 'Kantu solo', style: 'Artesanía', occasion: 'Navidad', product: 'carta', zone: 'frente', size: 'r20', base: '#f4f2ec',
  make: () => ({ layers: [...capa('Árbol de kantu', '#b3202a', A.d.arbol)] }) };
