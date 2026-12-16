// Una ciudad del rompecabezas: crea los archivos de la foto y del título, revisa que todo encaje y la pinta armada.
//   pnpm -s tsx tools/lugar.ts <ciudad> --crear _ayudante      escribe los seis lug-<ciudad>-{foto,foto-…,titulo}.ts
//   pnpm -s tsx tools/lugar.ts <ciudad> a,b,c,d --out carpeta  revisa y pinta; a–d son los cuatro dibujos, en el orden del cuadro
import { createCanvas } from '@napi-rs/canvas';
import { mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { loadPictures, root, shapePath, sourcesFrom, surfaces } from './engine-node';
import { loadTemplates } from './load-templates';
import { paintPiece } from '../src/lib/botones/pieza';
import type { Design } from '../src/lib/botones/model';
import { putName } from '../src/lib/proyectos/rotulo';

const args = process.argv.slice(2), flag = (k: string) => { const i = args.indexOf(k); return i >= 0 ? args[i + 1] : undefined; };
const id = args[0], dir = join(root, 'src/lib/proyectos/plantillas/lugares'), helper = flag('--crear');
if (helper) {
  const suyos = readdirSync(dir).filter((f) => f.startsWith(`lug-${id}-`) && !/-(foto|titulo)/.test(f)).map((f) => readFileSync(join(dir, f), 'utf8'));
  const ciudad = /name: '([^',]+),/.exec(suyos[0])![1], order = Math.max(...suyos.map((t) => Number(/order: (\d+)/.exec(t)?.[1] ?? 0))) + 1;
  const cabeza = (x: string) => `import type { Template } from '../../../botones/templates/kit';\nimport { ${x} } from './${helper}';\n`, comun = `style: 'Lugares', occasion: 'Lugares del Perú', fits: ['square']`;
  for (const p of ['sola', 'izquierda', 'derecha', 'arriba', 'abajo']) { const f = `lug-${id}-foto${p === 'sola' ? '' : `-${p}`}`;
    writeFileSync(join(dir, `${f}.ts`), `// ${ciudad}, foto con marco (${p}). El dibujo del marco está en \`${helper}\`.\n${cabeza('conFoto')}import { NOMBRE } from './_marco';\n\nexport default { order: ${order}, id: '${f}', name: \`${ciudad}, \${NOMBRE.${p}}\`, ${comun},\n  make: () => conFoto('${p}') } satisfies Template;\n`); }
  writeFileSync(join(dir, `lug-${id}-titulo.ts`), `// ${ciudad}, solo el título, para el centro del rompecabezas. Las letras están en \`${helper}\`.\n${cabeza('titulo')}\nexport default { order: ${order}, id: 'lug-${id}-titulo', name: '${ciudad}, solo el título', ${comun}, make: titulo } satisfies Template;\n`);
  console.log(`Listos los seis archivos de ${ciudad}.`);
} else {
  const { fromTemplate } = await import('../src/lib/botones/templates/engine'), { encaje } = await import('./encaje');
  const all = await loadTemplates([`lug-${id}-`]), hay = (t: string) => { const x = all.find((y) => y.id === `lug-${id}-${t}`); if (!x) throw new Error(`No existe lug-${id}-${t}`); return fromTemplate(x, 'square'); };
  const [a, b, c, d] = args[1].split(',').map(hay), out = resolve(flag('--out') ?? `${root}/.render`), [arriba, foto, abajo, iz, de, titulo] = ['foto-arriba', 'foto', 'foto-abajo', 'foto-izquierda', 'foto-derecha', 'titulo'].map(hay);
  const todas = [a, b, c, d, arriba, foto, abajo, iz, de, titulo], bad = await encaje([a, b, arriba, foto, c, abajo, iz, de, d, titulo], foto);
  for (const x of todas) {
    const names = x.layers.map((l) => l.name), dos = names.find((n, i) => names.indexOf(n) !== i), kb = JSON.stringify(x).length / 1024, largo = x.layers.find((l) => l.type === 'shape' && (l.drawing?.d.length ?? 0) >= 8000);
    if (x.layers.length > 60) bad.push(`${x.name}: ${x.layers.length} capas (máximo 60)`);
    if (dos) bad.push(`${x.name}: dos capas se llaman «${dos}»`);
    if (kb > 36) bad.push(`${x.name}: ${kb.toFixed(1)} KB (máximo 36)`);
    if (largo) bad.push(`${x.name}: «${largo.name}» pasa de 8000 letras`);
  }
  const sources = sourcesFrom(await loadPictures(todas)); mkdirSync(out, { recursive: true });
  const pinta = (nombre: string, rows: Design[][], size: number) => {
    const pad = 20, lienzo = createCanvas(size * rows[0].length + pad * 2, size * rows.length + pad * 2), ctx = lienzo.getContext('2d'); ctx.fillStyle = '#d9dcd6'; ctx.fillRect(0, 0, lienzo.width, lienzo.height);
    rows.forEach((r, j) => r.forEach((x, i) => { const sh = surfaces.shapeOf(x.shape), k = size / sh.face, over = (-(sh.side - sh.face) / 2) * k;
      ctx.save(); ctx.translate(pad + i * size, pad + j * size); ctx.beginPath(); shapePath(ctx as never, sh, sh.face, size / 2, size / 2, k); ctx.clip(); ctx.translate(over, over); paintPiece(ctx as never, x, k, sources as never); ctx.restore(); }));
    const ruta = join(out, `${id}-${nombre}.png`); writeFileSync(ruta, lienzo.toBuffer('image/png')); console.log(ruta);
  };
  putName(todas);
  pinta('dibujos', [[a, b], [c, d]], 520);
  pinta('nombre', [[a, b, arriba], [foto, c, abajo], [iz, de, d]], 360);
  putName(todas, titulo);
  pinta('titulo', [[a, b, arriba], [c, titulo, abajo], [iz, de, d]], 360);
  console.log(bad.length ? `FALLA:\n- ${bad.join('\n- ')}` : 'Encaja: todo bien.');
}
