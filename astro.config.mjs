import { defineConfig } from 'astro/config';
import { readFileSync, rmSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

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

// GitHub Pages: https://luandaja.github.io/qillqa/
export default defineConfig({
  site: 'https://luandaja.github.io',
  base: '/qillqa',
  trailingSlash: 'always',
  integrations: [privateDesigns],
});
