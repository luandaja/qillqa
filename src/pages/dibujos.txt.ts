// Los dibujos de la biblioteca y las paletas, una línea cada uno, para agentes de IA.
import { ASSETS, PACKS } from '../lib/botones/assets';
import { PALETTES } from '../lib/botones/palettes';

export const GET = () => new Response(`# Dibujos de qillqa\n\nid | nombre | tipo | ancho ÷ alto | palabras\n\n${ASSETS.map((a) => [a.id, a.label, PACKS[a.pack].label + (a.recolor ? ' (se tiñe)' : ''), Math.round((a.w / a.h) * 100) / 100, a.tags.join(', ')].join(' | ')).join('\n')}\n\n# Paletas\n\nid | nombre | grupo | colores\n\n${PALETTES.map((p) => [p.id, p.name, p.group, p.colors.join(' ')].join(' | ')).join('\n')}\n`, { headers: { 'content-type': 'text/plain; charset=utf-8' } });
