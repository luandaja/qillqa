import { text, type Template } from '../../../botones/templates/kit';
import { boton } from '../_foto';

// la hermana de «en mi máquina funciona», para cuando quien programa es el agente
export default {
  order: 15,
  id: 'pro-boton-contexto', name: 'En mi contexto funciona', style: 'Tipográfico', occasion: 'Programadores',
  make: (s) => boton(s, '#9ed8c3', () => [
    text('en mi\ncontexto\nfunciona', { name: 'Frase', font: 'JetBrains Mono', weight: 700, size: 9.6, color: '#161616', y: 0, maxW: 48 }),
  ]),
} satisfies Template;
