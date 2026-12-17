// La versión de qillqa sube sola en cada push a main (lo corre .github/workflows/deploy.yml antes de armar el sitio):
// un merge (una rama que se junta) sube el número del medio, 2.4.0 → 2.5.0; un commit suelto sube el último, 2.4.0 → 2.4.1.
// Si el push ya cambió "version" en package.json a mano, se respeta y no se toca.
//   node tools/version.mjs          → decide con git y escribe package.json; imprime la versión nueva (o nada)
//   node tools/version.mjs minor    → fuerza el tipo de salto
import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';

/** La siguiente versión: `minor` pone el último en 0; cualquier sufijo (-beta.1) se va. */
export function siguiente(version, tipo) {
  const [mayor = 0, menor = 0, parche = 0] = version.split('-')[0].split('.').map(Number);
  return tipo === 'minor' ? `${mayor}.${menor + 1}.0` : `${mayor}.${menor}.${parche + 1}`;
}

const git = (...args) => execFileSync('git', args, { encoding: 'utf8' }).trim();

/** ¿El último commit cambió la versión a mano? Compara package.json con el de su primer padre. */
function cambiadaAMano() {
  try {
    const antes = JSON.parse(git('show', 'HEAD^1:package.json')).version;
    return antes !== JSON.parse(readFileSync('package.json', 'utf8')).version;
  } catch {
    return false;
  }
}

/** Un merge tiene dos padres: la línea de `rev-list --parents` trae el commit y sus padres. */
const esMerge = () => git('rev-list', '--parents', '-n', '1', 'HEAD').split(' ').length > 2;

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  if (!process.argv[2] && cambiadaAMano()) process.exit(0);
  const tipo = process.argv[2] ?? (esMerge() ? 'minor' : 'patch');
  const texto = readFileSync('package.json', 'utf8');
  const pkg = JSON.parse(texto);
  const nueva = siguiente(pkg.version, tipo);
  writeFileSync('package.json', texto.replace(`"version": "${pkg.version}"`, `"version": "${nueva}"`));
  console.log(nueva);
}
