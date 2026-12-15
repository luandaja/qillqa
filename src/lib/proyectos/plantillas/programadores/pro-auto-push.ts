import { text, type AreaTemplate } from '../../../botones/templates/kit';

export default {
  order: 9,
  id: 'pro-auto-push', name: 'git push --force', style: 'Tipográfico', occasion: 'Programadores',
  product: 'auto', zone: 'parachoques', base: '#a9adb3',
  make: () => ({
    layers: [
      text('git push --force', { name: 'Código', font: 'JetBrains Mono', weight: 700, size: 30.5, color: '#161616', y: 0, maxW: 294 }),
    ],
  }),
} satisfies AreaTemplate;
