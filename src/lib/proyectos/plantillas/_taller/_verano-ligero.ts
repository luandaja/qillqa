import { pon as masa } from './_b';
import { ligero } from '../lugares/_retablo';
/** Como `pon`, con el trazo escrito corto (cinco centésimas de mm). */
export const pon = (name: string, fill: string, d: string | string[], o: Parameters<typeof masa>[3] = {}) => masa(name, fill, [d].flat().map((x) => ligero(x, 5)), o);
