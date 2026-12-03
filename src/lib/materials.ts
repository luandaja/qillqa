// Cómo se ve cada material en pantalla: el fondo es lo que queda, la tinta es lo que se corta o se pega.
export const MATERIALS = {
  cartulina: { label: 'Cartulina beige, fondo negro', ground: '#dccdb0', ink: '#161616' },
  'vinilo-dorado': { label: 'Vinilo dorado sobre verde', ground: '#1f5a3f', ink: '#d9ad55' },
  'vinilo-negro': { label: 'Vinilo negro sobre blanco', ground: '#f6f5f1', ink: '#161616' },
} as const;

export type MaterialId = keyof typeof MATERIALS;

export const base = (path = '') => `${import.meta.env.BASE_URL.replace(/\/$/, '')}/${path.replace(/^\//, '')}`;

export const mm = (n: number) => `${Number.isInteger(n) ? n : n.toFixed(1)}`;

// Colores con nombre de Cricut. Cricut no publica códigos: los tonos son aproximados.
// Para el color exacto, sube una foto de tu material y usa el cuentagotas.
export const CRICUT = {
  cartulina: [
    ['Black', '#1c1c1c'], ['White', '#f6f6f2'], ['Cream', '#efe4c8'], ['Kraft', '#c29a6b'],
    ['Burgundy', '#7b2135'], ['Orange', '#e5762c'], ['Bright Yellow', '#f4cc2e'], ['Emerald', '#17785a'],
    ['Pine Green', '#214d38'], ['Indigo', '#2e3b7c'], ['Royal Purple', '#5a2c85'], ['Lake Blue', '#3a77a6'],
    ['Pastel Pink', '#f4c5d2'], ['Pastel Blue', '#bcd7ee'], ['Pastel Green', '#c0e2c7'], ['Pastel Yellow', '#f7ebb1'],
  ],
  vinilo: [
    ['Black', '#161616'], ['White', '#f8f8f6'], ['Gold', '#cfa449'], ['Silver', '#b9bcc1'],
    ['Red', '#c3242f'], ['Pink', '#ef8fb1'], ['Orange', '#ea7b2e'], ['Yellow', '#f3d23b'],
    ['Green', '#1f8a4c'], ['Mint', '#9ed8c3'], ['Blue', '#2763b3'], ['Navy', '#1f2b4d'],
    ['Purple', '#6a3d9a'], ['Brown', '#6b4a32'],
  ],
} as const;
