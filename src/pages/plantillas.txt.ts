// Las plantillas y los proyectos, una línea cada uno, para agentes de IA. Las privadas no están: `TEMPLATES` no las trae al armar el sitio.
import { escritos } from '../lib/botones/vivos';
import { kindOf } from '../lib/botones/estantes';
import { fitsLabel, isAreaTemplate, TEMPLATES } from '../lib/botones/templates';
import { openPiece, PROJECTS, homeOf } from '../lib/proyectos';

const unaLinea = (s: string) => s.replace(/\s+/g, ' ').trim();

export const GET = () => {
  const lineas = TEMPLATES.map((t) => {
    const d = openPiece(t, {}), textos = escritos(d).slice(0, 12).map((e) => `${e.rotulo}=${unaLinea(e.text)}`).join('; ');
    return [t.id, t.name, t.occasion ?? t.style, isAreaTemplate(t) ? homeOf(t) : fitsLabel(t) || 'todos los botones y sticker', kindOf(d.layers), textos].map(unaLinea).join(' | ');
  });
  return new Response(`# Plantillas de qillqa\n\nid | nombre | ocasión | dónde va | trae (foto, texto o dibujo) | rótulo=texto de muestra\n\n${lineas.join('\n')}\n\n# Proyectos: varias piezas que van juntas\n\nid | nombre | ocasión | qué es | plantillas\n\n${PROJECTS.map((p) => [p.id, p.name, p.occasion, p.about, [...new Set(p.pieces.map((x) => x.template))].slice(0, 12).join(', ')].map(unaLinea).join(' | ')).join('\n')}\n`, { headers: { 'content-type': 'text/plain; charset=utf-8' } });
};
