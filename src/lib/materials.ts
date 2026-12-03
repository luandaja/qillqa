// Cómo se ve cada material en pantalla: el fondo es lo que queda, la tinta es lo que se corta o se pega.
export const MATERIALS = {
  cartulina: { label: 'Cartulina beige, fondo negro', ground: '#dccdb0', ink: '#161616' },
  'vinilo-dorado': { label: 'Vinilo dorado sobre verde', ground: '#1f5a3f', ink: '#d9ad55' },
  'vinilo-negro': { label: 'Vinilo negro sobre blanco', ground: '#f6f5f1', ink: '#161616' },
} as const;

export type MaterialId = keyof typeof MATERIALS;

export const base = (path = '') => `${import.meta.env.BASE_URL.replace(/\/$/, '')}/${path.replace(/^\//, '')}`;

export const mm = (n: number) => `${Number.isInteger(n) ? n : n.toFixed(1)}`;
