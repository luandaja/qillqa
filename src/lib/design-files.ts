// Lectura de los SVG con capas en tiempo de build (Node).
import fs from 'node:fs';
import path from 'node:path';
import * as opentype from 'opentype.js';
import type { Font } from 'opentype.js';
import { outlineSvgText } from './outline';

// en Node opentype.js llega como CommonJS: `parse` vive en el export por defecto
const parse: typeof opentype.parse = (opentype as any).parse ?? (opentype as any).default.parse;

const root = process.cwd();
let font: Font | undefined;

export function letteringFont() {
  if (!font) {
    const file = path.join(root, 'node_modules/@fontsource/jetbrains-mono/files/jetbrains-mono-latin-700-normal.woff');
    const buf = fs.readFileSync(file);
    font = parse(buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength));
  }
  return font;
}

export const readDesign = (file: string) => fs.readFileSync(path.join(root, 'public/designs', file), 'utf8');

/** El SVG listo para incrustar: sin medidas en mm (escala con su contenedor), con un título accesible. */
export function inlineDesign(file: string, title: string) {
  return readDesign(file)
    .replace(/\s(width|height)="[^"]*mm"/g, '')
    .replace('<svg ', `<svg role="img" aria-label="${title.replace(/"/g, '&quot;')}" `);
}

/** Versión para vista previa (máscara CSS): el texto ya en curvas, porque una imagen no carga fuentes web. */
export const previewDesign = (file: string) => outlineSvgText(readDesign(file), letteringFont());
