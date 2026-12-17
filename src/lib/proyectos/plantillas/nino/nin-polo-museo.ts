import { hueco, text, type Layer } from '../_taller/_b';
export default { order: 2, id: 'nin-polo-museo', name: 'Su dibujo en el polo', style: 'Fotos', occasion: 'Día del Niño', product: 'polo', zone: 'frente', base: '#f4f2ec', tech: 'impreso',
  make: () => ({ layers: [ { ...hueco('rect', 250, 0, -27, { h: 200, name: 'Dibujo' }), photo: '', muestra: 'familia' } as Layer,
    text('Mi familia en Písac', { name: 'Obra', font: 'Space Grotesk Variable', weight: 700, size: 21.5, color: '#161616', x: -71, align: 'left', y: 95, maxW: 200 }), text('Piero, 5 años', { name: 'Artista', font: 'Space Grotesk Variable', weight: 400, size: 18, color: '#161616', x: -71, align: 'left', y: 120, maxW: 200 }) ] }) };
