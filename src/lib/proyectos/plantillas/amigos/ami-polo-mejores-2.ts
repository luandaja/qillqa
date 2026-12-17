import { text } from '../_taller/_b';
export default { order: 11, id: 'ami-polo-mejores-2', name: 'La mala influencia, mejores amigas', style: 'Tipográfico', occasion: 'Grupo de amigos', product: 'polo', zone: 'frente', base: '#24272b',
  make: () => ({ layers: [
    text('LA MALA\nINFLUENCIA', { name: 'Quién', font: 'Anton', size: 68, color: '#f8f8f6', y: -46, maxW: 246 }),
    text('mejores amigas\ndesde 2009', { name: 'Desde', font: 'Space Grotesk Variable', weight: 700, size: 30, color: '#ef8fb1', y: 60, maxW: 246 }),
  ] }) };
