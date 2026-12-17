import { text } from '../_taller/_b';
// hace par con el de «jarana»: mismo cuerpo, mismo margen y los mismos cuatro renglones, para que padre e hijo se contesten
const f = (t: string, name: string, y: number) => text(t, { name, font: 'Anton', size: 72, color: '#ea7b2e', x: -120, align: 'left', y, maxW: 240 });
export default { order: 24, id: 'temp-hc-polo-dulces-2', name: 'Vine por los dulces (afiche)', style: 'Chicha', occasion: 'Halloween y Canción Criolla', product: 'polo', zone: 'frente', base: '#24272b',
  make: () => ({ layers: [f('VINE', 'Frase 1', -104), f('POR', 'Frase 2', -34), f('LOS', 'Frase 3', 36), f('DULCES', 'Motivo', 106)] }) };
