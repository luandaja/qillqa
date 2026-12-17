import { boton, cada, hoja, pon, text, type Layer } from '../../../proyectos/plantillas/_taller/_b'; import { tendido } from '../../../proyectos/plantillas/_taller/_calzon';
export default { id: 'temporada-calzon-amarillo-2', name: 'Calzón de cábala', style: 'Ilustrado', occasion: 'Año Nuevo',
  make: (s: any) => boton(s, '#16213f', () => [ ...tendido(1.12, -2, { tela: '#f7c62e', canto: '#d99a12', gancho: '#efd3a0', cordel: '#f4ead6', largo: 34 }).map((l) => ({ ...l, rot: 0 })),
    text('talla:', { name: 'Talla', font: 'Special Elite', size: 3.6, color: '#16213f', y: -0.6, maxW: 18 }), text('la que salga', { name: 'Frase', font: 'Special Elite', size: 3.6, color: '#16213f', y: 3.4, maxW: 22 }) ] as Layer[]) };
