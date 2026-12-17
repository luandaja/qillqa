import type { ProductId } from './catalogo';

const svg = (d: string) => `<svg viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
/** Silueta de cada producto, rellena con el color del texto. */
export const PRODUCT_ICON: Record<ProductId | 'boton', string> = {
  boton: svg('<circle cx="12" cy="12" r="8.5"/>'),
  polo: svg('<path d="M8.6 3 3 5.6l1.6 5 2.3-.7V21h10.2V9.9l2.3.7 1.6-5L15.4 3a3.6 3.6 0 0 1-6.8 0Z"/>'),
  gorro: svg('<path d="M4 14.5C4 9 7.2 5.5 11.5 5.5S19 9 19 13.6c1.8.3 3 1 3 2.1 0 .9-.9 1.3-2 1.3-4.5 0-9-1.2-16-.4Z"/>'),
  tomatodo: svg('<path d="M6 4.5h11v2H6Zm.6 3h9.8l-.2 2.5h1.6c1.7 0 2.7 1 2.7 2.6v1.4c0 1.7-1 2.7-2.7 2.7h-2.1L15 21H8Zm9.4 4.3-.2 3.1h1.6c.7 0 1.1-.3 1.1-1v-1.1c0-.7-.4-1-1.1-1Z"/>'),
  sticker: svg('<path d="M6 3h12a3 3 0 0 1 3 3v7.2L13.2 21H6a3 3 0 0 1-3-3V6a3 3 0 0 1 3-3Zm8.2 15.6 4.4-4.4h-2.9c-.9 0-1.5.6-1.5 1.5Z"/>'),
  carta: svg('<path d="M3 5.5 11.2 4v16L3 18.5Zm9.8-1.5h7.7c.3 0 .5.2.5.5v15c0 .3-.2.5-.5.5h-7.7Z"/>'),
  lamina: svg('<path d="M4 4.5h16v15H4Zm2 2v11h12v-11Zm1.5 8.5 3-4 2.2 2.6 1.6-1.8 2.2 3.2Z"/>'),
  auto: svg('<path d="M6.2 6.5C6.6 5.5 7.3 5 8.4 5h7.2c1.1 0 1.8.5 2.2 1.5l1.4 3.7c1.1.4 1.8 1.3 1.8 2.5V18c0 .6-.4 1-1 1h-1.5c-.6 0-1-.4-1-1v-1h-11v1c0 .6-.4 1-1 1H4c-.6 0-1-.4-1-1v-5.3c0-1.2.7-2.1 1.8-2.5Zm1.9.6L6.9 10h10.2L15.9 7.1Z"/>'),
};
