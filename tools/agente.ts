// Las herramientas del editor desde la terminal: `pnpm agente <herramienta> '<json>'`. El diseño queda en `.render/agente/<nombre>.json`
// entre una llamada y otra, y `ver` deja al lado el PNG. Sin argumentos, dice qué hay. Ver docs/v2/agentes.md.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join, relative } from 'node:path';
import { HERRAMIENTAS, usar } from '../src/lib/agente/herramientas';
import { CARPETA, esNombre, mesaLocal } from './agente-mesa';
import { root } from './engine-node';

const args = process.argv.slice(2), opcion = (k: string) => { const i = args.indexOf(`--${k}`); return i < 0 ? undefined : args.splice(i, 2)[1]; }, bandera = (k: string) => { const i = args.indexOf(`--${k}`); return i >= 0 && Boolean(args.splice(i, 1)); };
const nombre = opcion('nombre') ?? 'mesa', privadas = bandera('privadas'), [cual, texto] = args;
const sale = (o: unknown) => console.log(JSON.stringify(o, null, 1));

if (!cual) {
  console.log(`pnpm agente <herramienta> '<json>' [--nombre mi-boton] [--privadas]\nEl JSON también puede llegar por la entrada: pnpm agente cambiar - < cambios.json\n\n${HERRAMIENTAS.map((h) => `${h.nombre}\n  ${h.descripcion}\n  ${JSON.stringify((h.entrada as { properties: object }).properties)}`).join('\n\n')}`);
} else if (!esNombre(nombre)) {
  sale({ ok: false, errores: [{ campo: '--nombre', problema: 'Lleva solo minúsculas, números y guiones.' }] });
  process.exitCode = 1;
} else {
  let entrada: unknown;
  try { entrada = texto === undefined ? {} : JSON.parse(texto === '-' ? readFileSync(0, 'utf8') : texto); } catch (e) { sale({ ok: false, errores: [{ problema: `Eso no es JSON: ${(e as Error).message}` }] }); process.exit(1); }
  const r = await usar(await mesaLocal({ archivo: nombre, privadas }), cual, entrada);
  if (r.ok && r.vista?.png) {
    mkdirSync(CARPETA, { recursive: true });
    const png = join(CARPETA, `${nombre}${r.datos.pieza && (entrada as { pieza?: number }).pieza ? `-${(entrada as { pieza: number }).pieza}` : ''}.png`);
    writeFileSync(png, r.vista.png);
    r.datos.imagen = relative(root, png);
  }
  sale(r.ok ? r.datos : r);
  if (!r.ok) process.exitCode = 1;
}
