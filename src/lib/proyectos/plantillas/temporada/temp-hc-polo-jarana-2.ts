import { text } from '../_taller/_b';
// hace par con el de «dulces»: mismo cuerpo, mismo margen y los mismos cuatro renglones, para que padre e hijo se contesten
const f = (t: string, name: string, y: number) => text(t, { name, font: 'Anton', size: 72, color: '#ea7b2e', x: -120, align: 'left', y, maxW: 240 });
export default { order: 25, id: 'temp-hc-polo-jarana-2', name: 'Vine por la jarana (afiche)', style: 'Chicha', occasion: 'Halloween y Canción Criolla', product: 'polo', zone: 'frente', base: '#24272b',
  make: () => ({ layers: [f('VINE', 'Frase 1', -104), f('POR', 'Frase 2', -34), f('LA', 'Frase 3', 36), f('JARANA', 'Motivo', 106)] }) };
