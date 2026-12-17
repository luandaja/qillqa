import { boton, penumbra, photo, text } from '../_taller/_b';
const C = '#fff0d2', f = { font: 'Fraunces Variable', weight: 900, color: C };
export default { order: 40, id: 'nav-cusco-boton-foto', name: 'Navidad en Cusco, tu foto', style: 'Fotos', occasion: 'Navidad',
  make: (s: any) => boton(s, '#3a0710', () => [
    photo(66, { photo: '', muestra: 'familia@500,300,500,290', y: -2 }), penumbra('#5e0d1a', 12, 40),
    text('Navidad en', { ...f, name: 'Frase', size: 5, y: 0.6, maxW: 40 }), text('Cusco', { ...f, name: 'Lugar', size: 16.5, y: 10.4, spacing: -0.3, maxW: 47 }),
    text('con ponche y chompa', { ...f, name: 'Remate', size: 3.9, color: '#ffc95c', y: 20.4, maxW: 36 }),
  ]) };
