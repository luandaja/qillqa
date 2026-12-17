// Pasa una fuente SVG de un solo trazo (las Hershey y EMS de Evil Mad Scientist, las de Inkscape «Hershey Text»)
// a un módulo de src/lib/plumon/letras/. Copia la licencia que trae el archivo: tiene que viajar con los datos.
//   pnpm tsx tools/plumon-fuente.ts <fuente.svg> <id> "<Nombre>" [--sin-suavizar]
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const [archivo, id, nombre] = process.argv.slice(2).filter((a) => !a.startsWith('--'));
if (!archivo || !id || !nombre) { console.error('uso: pnpm tsx tools/plumon-fuente.ts <fuente.svg> <id> "<Nombre>"'); process.exit(1); }
const svg = readFileSync(archivo, 'utf8');
const ent = (s: string) => s.replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16))).replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(+n))
  .replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
const attr = (tag: string, k: string) => tag.match(new RegExp(`\\s${k}="([^"]*)"`))?.[1];
const licencia = (svg.match(/<metadata>([\s\S]*?)<\/metadata>/)?.[1] ?? '').trim();
if (!licencia) { console.error('El archivo no trae licencia en <metadata>: no se convierte.'); process.exit(1); }
const font = svg.match(/<font\b[^>]*>/)![0], face = svg.match(/<font-face\b[^>]*>/)![0];
const defecto = Number(attr(font, 'horiz-adv-x') ?? 500);
const glifos: Record<string, { avance: number; d: string }> = {};
for (const [tag] of svg.matchAll(/<glyph\b[^>]*>/g)) {
  const u = attr(tag, 'unicode'); if (u === undefined) continue;
  const c = ent(u); if ([...c].length !== 1 || glifos[c]) continue;
  glifos[c] = { avance: Number(attr(tag, 'horiz-adv-x') ?? defecto), d: (attr(tag, 'd') ?? '').replace(/\s+/g, ' ').trim() };
}
// alto de la mayúscula: la «H» manda (cap-height de las Hershey no siempre coincide con el dibujo)
const ys = (d: string) => [...d.matchAll(/[-\d.]+[ ,]+([-\d.]+)/g)].map((m) => +m[1]);
const mayuscula = Math.max(...ys(glifos.H?.d ?? '')) || Number(attr(face, 'cap-height') ?? 700);
const asc = Number(attr(face, 'ascent') ?? 800), desc = Number(attr(face, 'descent') ?? -200);
const suave = !process.argv.includes('--sin-suavizar');
const cuerpo = `// Generado por tools/plumon-fuente.ts desde ${archivo.split('/').pop()}: no editar a mano.
// ${nombre}: ${Object.keys(glifos).length} glifos de un solo trazo.
/*
${licencia.replace(/\*\//g, '* /')}
*/
import type { Fuente } from '../fuente';

const fuente: Fuente = {
  id: ${JSON.stringify(id)},
  nombre: ${JSON.stringify(nombre)},
  mayuscula: ${mayuscula},
  renglon: ${Math.round((asc - desc) * 1.05)},
  espacio: ${glifos[' ']?.avance ?? defecto},
  suave: ${suave},
  licencia: ${JSON.stringify(licencia)},
  glifos: {
${Object.entries(glifos).map(([c, g]) => `    ${JSON.stringify(c)}: { avance: ${g.avance}, d: ${JSON.stringify(g.d)} },`).join('\n')}
  },
};
export default fuente;
`;
const destino = join(import.meta.dirname, '..', 'src/lib/plumon/letras', `${id}.ts`);
writeFileSync(destino, cuerpo);
console.log(`${destino}: ${Object.keys(glifos).length} glifos, mayúscula ${mayuscula}`);
