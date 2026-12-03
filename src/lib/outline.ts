// Convierte <text> de un SVG en <path> con la fuente real (opentype.js), para Cricut y para las vistas previas.
import type { Font } from 'opentype.js';

const attr = (tag: string, name: string) => tag.match(new RegExp(`\\s${name}="([^"]*)"`))?.[1];

const unescape = (s: string) =>
  s.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, '&');

/** Trazo de un texto anclado como lo hace SVG (start, middle o end), en las unidades del viewBox. */
export function textPath(font: Font, text: string, x: number, y: number, size: number, anchor = 'start') {
  const width = font.getAdvanceWidth(text, size);
  const x0 = anchor === 'middle' ? x - width / 2 : anchor === 'end' ? x - width : x;
  return font.getPath(text, x0, y, size).toPathData(3);
}

/** Reemplaza cada <text>…</text> de un SVG en texto plano por un <path> equivalente. */
export function outlineSvgText(svg: string, font: Font) {
  return svg.replace(/<text\b([^>]*)>([\s\S]*?)<\/text>/g, (_m, attrs: string, body: string) => {
    const tag = ` ${attrs}`;
    const d = textPath(
      font,
      unescape(body.replace(/<[^>]+>/g, '')),
      Number(attr(tag, 'x') ?? 0),
      Number(attr(tag, 'y') ?? 0),
      Number(attr(tag, 'font-size') ?? 16),
      attr(tag, 'text-anchor') ?? 'start',
    );
    return `<path fill="${attr(tag, 'fill') ?? '#000'}" d="${d}"/>`;
  });
}
