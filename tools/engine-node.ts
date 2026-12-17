// El motor del editor fuera del navegador: canvas de Node, las fuentes del proyecto y los assets. Lo usan las herramientas y los tests.
import { createCanvas, DOMMatrix, GlobalFonts, loadImage, Path2D } from '@napi-rs/canvas';
import { readdirSync, readFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

export const root = resolve(import.meta.dirname, '..');
const nm = (p: string) => join(root, 'node_modules', p);

// el motor usa document.createElement('canvas') para medir texto y filtrar fotos
Object.assign(globalThis, { document: { createElement: () => createCanvas(1, 1) }, Path2D, DOMMatrix });

const FONTS: [string, string][] = [
  ['@fontsource/anton/files/anton-latin-400-normal.woff2', 'Anton'],
  ['@fontsource/archivo-black/files/archivo-black-latin-400-normal.woff2', 'Archivo Black'],
  ['@fontsource/rubik-mono-one/files/rubik-mono-one-latin-400-normal.woff2', 'Rubik Mono One'],
  ['@fontsource-variable/fraunces/files/fraunces-latin-wght-normal.woff2', 'Fraunces Variable'],
  ['@fontsource/dm-serif-display/files/dm-serif-display-latin-400-normal.woff2', 'DM Serif Display'],
  ['@fontsource/pacifico/files/pacifico-latin-400-normal.woff2', 'Pacifico'],
  ['@fontsource-variable/caveat/files/caveat-latin-wght-normal.woff2', 'Caveat Variable'],
  ['@fontsource-variable/bricolage-grotesque/files/bricolage-grotesque-latin-wght-normal.woff2', 'Bricolage Grotesque Variable'],
  ['@fontsource/jetbrains-mono/files/jetbrains-mono-latin-400-normal.woff2', 'JetBrains Mono'],
  ['@fontsource/jetbrains-mono/files/jetbrains-mono-latin-700-normal.woff2', 'JetBrains Mono'],
];
for (const [file, family] of FONTS) GlobalFonts.registerFromPath(nm(file), family);
// fuentes que agreguen después: cualquier @fontsource que esté en model.FONTS con archivo latin-400 o latin-wght
export const model = await import(pathToFileURL(join(root, 'src/lib/botones/model.ts')).href);
export const assets = await import(pathToFileURL(join(root, 'src/lib/botones/assets.ts')).href);
export const muestras = await import(pathToFileURL(join(root, 'src/lib/botones/muestras.ts')).href);
export const { SHAPES, shapePath } = await import(pathToFileURL(join(root, 'src/lib/botones/config.ts')).href);
export const surfaces = await import(pathToFileURL(join(root, 'src/lib/productos/superficies.ts')).href);
for (const f of model.FONTS as { family: string; pkg?: string }[]) {
  if (FONTS.some(([, fam]) => fam === f.family) || !f.pkg) continue;
  const dir = nm(`${f.pkg}/files`);
  const file = readdirSync(dir).find((n) => /-latin-(400|wght)-normal\.woff2$/.test(n));
  if (file) GlobalFonts.registerFromPath(join(dir, file), f.family);
}

/** Los assets que usan los diseños: el SVG a 1024 px de lado largo (así se rasteriza nítido) y luego a canvas. */
const ASSET_PX = 1024;
export async function loadPictures(designs: any[]) {
  const pictures = new Map<string, any>();
  const refs = new Set<string>(designs.flatMap((d) => d.layers.filter((l: any) => l.type === 'image' && assets.isAssetRef(l.photo)).map((l: any) => l.photo)));
  for (const ref of refs) {
    const file = assets.assetFile(ref);
    const a = assets.assetOf(ref);
    if (!file || !a) { console.warn(`asset desconocido: ${ref}`); continue; }
    try {
      const k = ASSET_PX / Math.max(a.w, a.h);
      const w = Math.round(a.w * k), h = Math.round(a.h * k);
      const svg = readFileSync(join(root, 'public/botones/assets', file), 'utf8')
        .replace(/<svg\b([^>]*)>/, (_m, attrs: string) => `<svg${attrs.replace(/\s(width|height)="[^"]*"/g, '')} width="${w}" height="${h}">`);
      const img = await loadImage(Buffer.from(svg));
      const c = createCanvas(w, h);
      c.getContext('2d').drawImage(img, 0, 0, w, h);
      pictures.set(ref, c);
    } catch (e) { console.warn(`no pude cargar ${ref}: ${(e as Error).message}`); }
  }
  // los huecos sin foto: su muestra
  for (const id of new Set<string>(designs.flatMap((d) => d.layers.filter((l: any) => l.type === 'image' && !l.photo).map(muestras.imagenDe))))
    pictures.set(id, await loadImage(readFileSync(join(root, 'public', muestras.archivoMuestra(id)))));
  return pictures;
}
export const sourcesFrom = (pictures: Map<string, any>) => ({
  image: (l: any) => {
    const raw = pictures.get(l.photo);
    if (!raw) return undefined;
    const tinted = l.tint ? model.tinted(raw, l.tint) : raw;
    return model.plainFilter(l.filter) ? tinted : model.applyFilter(tinted, l.filter);
  },
  muestra: (l: any) => {
    const raw = pictures.get(muestras.imagenDe(l));
    return !raw || model.plainFilter(l.filter) ? raw : model.applyFilter(raw, l.filter);
  },
});
