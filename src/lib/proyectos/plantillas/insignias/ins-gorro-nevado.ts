import type { AreaTemplate } from '../../../botones/templates/kit';
import { nevado } from './_dibujos';
import { bordada, curva, grueso, parche } from './_parche';

const TELA = '#22355a', HILO = '#f1e5c4', ORO = '#c49d45';
const R = 25;

export default {
  order: 21,
  id: 'ins-gorro-nevado', name: 'Parche de cumbre', style: 'Insignia', occasion: 'Insignias y medallas',
  product: 'gorro', zone: 'frente', base: '#c9b48a', tech: 'impreso',
  make: () => ({
    layers: grueso([
      ...parche(R, { tela: TELA, hilo: ORO, pespunte: R - 3.6, ancho: 2.8, paso: 1.4 }),
      curva('SUBÍ AL', R - 7.6, 'top', { name: 'Logro', size: 4.4, spacing: 0.5, color: HILO }),
      ...nevado(0.82, '#7fb6c8', '#ffffff', -0.6),
      bordada('AUSANGATE', { name: 'Lugar', size: 4.6, spacing: 0.4, color: HILO, y: 10.6, maxW: 32 }),
      curva('6384 m', R - 7.4, 'bottom', { name: 'Altura', size: 4.2, spacing: 0.4, color: ORO }),
    ]),
  }),
} satisfies AreaTemplate;
