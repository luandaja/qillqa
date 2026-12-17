import { boton, caja, look, photo, pon, text, type Layer } from '../../../proyectos/plantillas/_taller/_b';
// primera plana: la proeza del domingo
const T = '#1b1714', P = '#f2e6cc';
export default { id: 'fotos-papa-heroe-2', name: 'Papá en primera plana', style: 'Fotos', occasion: 'Día del Padre',
  make: (s: any) => boton(s, P, (r) => { const x = r ? -11.4 : -14; return [
    photo(64, { photo: '', muestra: 'papa@520,330,400,270', x: 13, y: 0, filter: look({ mode: 'halftone', dark: '#1b1714', light: '#efe0c0', dots: 180, contrast: 14 }) }),
    pon('Columna de papel', P, caja(-36, -36, 36 + x + 14.4, 72)), pon('Filete', T, [caja(x - 12.4, -10.6, 24.4, 0.9), caja(x - 12.4, 14, 24.4, 0.35)]),
    text('Papá\narregló\nel caño', { name: 'Titular', font: 'Abril Fatface', size: 7.4, color: T, x: x - 0.4, y: 2, maxW: 24 }),
    text('Cusco, domingo\n21 de junio', { name: 'Fecha', font: 'Instrument Serif', size: 3.2, color: T, x: x + 1.2, y: 18, maxW: 22 }),
  ] as Layer[]; }) };
