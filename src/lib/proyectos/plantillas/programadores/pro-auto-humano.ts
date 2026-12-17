import { text } from '../_taller/_b';
// en el parachoques, como comentario de código: el auto (todavía) no se maneja solo
const N = '#161616';
export default { order: 24, id: 'pro-auto-humano', name: '// lo maneja un humano', style: 'Tipográfico', occasion: 'Programadores', product: 'auto', zone: 'parachoques', base: '#a9adb3',
  make: () => ({ layers: [text('// lo maneja\n// un humano', { name: 'Código', font: 'JetBrains Mono', weight: 700, size: 30, align: 'left', x: -112, outline: 0.9, outlineColor: N, color: N, maxW: 294 })] }) };
