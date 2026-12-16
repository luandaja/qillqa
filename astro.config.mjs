import { defineConfig } from 'astro/config';
import { readFileSync, rmSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import offline from './src/offline/armar.mjs';

/** Los diseños de src/privados.json no se publican: se borra su SVG de public/ del sitio armado. */
const privateDesigns = {
  name: 'qillqa-privados',
  hooks: {
    'astro:build:done': ({ dir, logger }) => {
      const { privados } = JSON.parse(readFileSync('src/privados.json', 'utf8'));
      for (const id of privados) {
        const front = readFileSync(`src/content/designs/${id}.md`, 'utf8').split(/^---$/m)[1] ?? '';
        const svg = front.match(/^svg:\s*(\S+)/m)?.[1];
        if (svg) rmSync(fileURLToPath(new URL(`designs/${svg}`, dir)), { force: true });
        logger.info(`privado, no se publica: ${id}`);
      }
    },
  },
};

// Cloudflare Pages pone CF_PAGES=1 al armar y sirve desde la raíz del dominio propio.
// Sin eso (local y GitHub Pages) queda https://luandaja.github.io/qillqa/
const cloudflare = process.env.CF_PAGES === '1';

export default defineConfig({
  site: cloudflare ? 'https://qillqa.luandaja.dev' : 'https://luandaja.github.io',
  base: cloudflare ? '/' : '/qillqa',
  trailingSlash: 'always',
  // la lista para usar sin conexión va al final: después de quitar lo privado
  integrations: [privateDesigns, offline],
});
