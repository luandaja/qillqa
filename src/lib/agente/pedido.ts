// El enlace que una IA puede escribir a mano: `/botones/#d={"medida":"round",…}`, tal cual o con los signos en %. Va después del `#`, así
// que el navegador no lo manda a ningún servidor. Lo que trae es externo: `armar` lo valida y la persona lo ve antes de guardarlo.
import { falla } from './fallas';

export const PEDIDO_MAX = 60_000;

/** El JSON de un enlace `#d=` entero, de su parte final o pegado suelto (también entre ```json```). */
export function leerPedido(text: string): unknown {
  if (text.length > PEDIDO_MAX * 3) falla('El enlace es demasiado largo.');
  const desde = text.indexOf('#d='), crudo = desde < 0 ? text.replace(/^\s*```(json)?/, '').replace(/```\s*$/, '') : text.slice(desde + 3);
  for (const s of [crudo, suelto(crudo)]) {
    if (!s || s.length > PEDIDO_MAX) continue;
    try { return JSON.parse(s); } catch { /* se prueba de la otra forma */ }
  }
  return falla('El pedido no es un JSON completo: revisa comillas y llaves, o pide el enlace otra vez.');
}
/** Sin los `%`; un `%` suelto («100%») se queda como está, y lo que siga al enlace en un mensaje no estorba. */
const suelto = (s: string) => { try { return decodeURIComponent((/^\s*(%7B\S*)/i.exec(s)?.[1] ?? s.trim()).replace(/%(?![0-9a-f]{2})/gi, '%25')); } catch { return undefined; } };

export const enlacePedido = (pedido: unknown, base: string) => `${base}#d=${encodeURIComponent(JSON.stringify(pedido))}`;
