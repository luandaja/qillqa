// Para instalar qillqa como una aplicación, en el teléfono o en la computadora.
import { base } from '../lib/materials';

export const GET = () => new Response(JSON.stringify({
  id: base(), name: 'qillqa', short_name: 'qillqa', description: 'Diseños para imprimir y cortar, también sin conexión.', lang: 'es-PE',
  start_url: base(), scope: base(), display: 'standalone', background_color: '#eceee8', theme_color: '#25594b',
  icons: [
    { src: base('favicon.svg'), type: 'image/svg+xml', sizes: 'any' },
    { src: base('icono-192.png'), type: 'image/png', sizes: '192x192' },
    { src: base('icono-512.png'), type: 'image/png', sizes: '512x512' },
    { src: base('icono-lleno-512.png'), type: 'image/png', sizes: '512x512', purpose: 'maskable' },
  ],
  shortcuts: [{ name: 'Editor', url: base('botones/') }, { name: 'Proyectos', url: base('proyectos/') }],
}), { headers: { 'content-type': 'application/manifest+json' } });
