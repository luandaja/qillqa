// Versión visible en la web. Sube sola en cada push a main (tools/version.mjs, desde .github/workflows/deploy.yml).
import pkg from '../../package.json';

export const VERSION: string = pkg.version;
