import { text } from '../_taller/_b';
// la línea de la terminal tal cual, con el cursor esperando; el cursor es parte del texto, así sigue a lo que se escriba
const N = '#161616';
export default { order: 9, id: 'pro-auto-push', name: 'git push --force', style: 'Tipográfico', occasion: 'Programadores', product: 'auto', zone: 'parachoques', base: '#a9adb3',
  make: () => ({ layers: [text('git push --force_', { name: 'Código', font: 'JetBrains Mono', weight: 700, size: 28.6, outline: 0.9, outlineColor: N, color: N, maxW: 294 })] }) };
