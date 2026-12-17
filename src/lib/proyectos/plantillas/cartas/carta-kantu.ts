import { capa } from './_carta';
import { tarjetaAndina as T } from './_dibujos';
// la tarjeta del kantu (antes /tarjeta-andina/): todo lo dibujado se cala y deja ver el inserto oscuro.
// El marco es una línea de corte con rombos que dejan puentes para que el centro no se caiga.
const SE_VE = '#18211d';
export default { order: 1, id: 'carta-kantu', name: 'Tarjeta del kantu', style: 'Artesanía', occasion: 'Navidad', product: 'carta', zone: 'frente', size: 'r20', base: '#d9c7a3',
  make: () => ({ layers: [
    ...capa('Marco', SE_VE, T.d.marco), ...capa('Árbol de kantu', SE_VE, T.d.arbol), ...capa('Estrella', SE_VE, T.d.estrella),
    ...capa('Regalo de telar', SE_VE, T.d['regalo-telar']), ...capa('Regalo con rombo', SE_VE, T.d['regalo-rombo']),
    ...capa('Estrellas', SE_VE, T.d.estrellas), ...capa('Luna', SE_VE, T.d.luna),
  ] }) };
