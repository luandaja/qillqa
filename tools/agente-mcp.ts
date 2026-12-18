// Servidor MCP local: las mismas ocho herramientas para un agente que corre en esta computadora (Claude Code, Claude Desktop, Codex…).
// Habla JSON-RPC por la entrada y la salida del proceso: no abre puertos, no usa la red y no suma dependencias. Ver docs/v2/agentes.md.
import { HERRAMIENTAS, usar } from '../src/lib/agente/herramientas';
import { PREGUNTAS, REGLAS } from '../src/lib/agente/opciones';
import { VERSION } from '../src/lib/version';
import { esNombre, mesaLocal } from './agente-mesa';

// la salida es solo del protocolo
console.log = console.info = console.error;

const args = process.argv.slice(2), i = args.indexOf('--nombre'), archivo = i < 0 ? undefined : args[i + 1];
if (i >= 0 && !(archivo && esNombre(archivo))) { console.error('--nombre lleva solo minúsculas, números y guiones.'); process.exit(1); }

const VERSIONES = ['2025-11-25', '2025-06-18', '2025-03-26', '2024-11-05'], LINEA_MAX = 1_000_000;
const mesa = mesaLocal({ archivo, privadas: args.includes('--privadas') });

const tools = HERRAMIENTAS.map((h) => ({ name: h.nombre, title: h.titulo, description: h.descripcion, inputSchema: h.entrada, annotations: { title: h.titulo, readOnlyHint: h.lee, destructiveHint: false, openWorldHint: false } }));
const instructions = `Herramientas para diseñar botones, stickers, polos, cartas y láminas en qillqa. Primero pregunta:\n${PREGUNTAS.map((r) => `- ${r}`).join('\n')}\nCamino corto: «opciones» con los temas «reglas» y, si son varias piezas, «juegos»; «buscar» una plantilla, «abrir» con sus textos, «cambiar» lo que haga falta, «ver» y corregir, y «compartir» para darle el enlace a la persona.\n${REGLAS.map((r) => `- ${r}`).join('\n')}`;

type Id = string | number | null;
const manda = (o: object) => void process.stdout.write(`${JSON.stringify({ jsonrpc: '2.0', ...o })}\n`);
const error = (id: Id, code: number, message: string) => manda({ id, error: { code, message } });

async function atender(linea: string) {
  let m: { id?: Id; method?: string; params?: Record<string, unknown> };
  try { m = JSON.parse(linea); } catch { return error(null, -32700, 'Eso no es JSON.'); }
  if (typeof m !== 'object' || m === null || Array.isArray(m) || typeof m.method !== 'string') return error(null, -32600, 'Pedido inválido.');
  // sin id es un aviso: no se contesta
  if (m.id === undefined) return;
  const { id, method, params = {} } = m;
  switch (method) {
    case 'initialize': {
      const pide = params.protocolVersion;
      return manda({ id, result: { protocolVersion: VERSIONES.includes(pide as string) ? pide : VERSIONES[0], capabilities: { tools: {} }, serverInfo: { name: 'qillqa', title: 'qillqa', version: VERSION }, instructions } });
    }
    case 'ping': return manda({ id, result: {} });
    case 'tools/list': return manda({ id, result: { tools } });
    case 'tools/call': {
      if (!tools.some((t) => t.name === params.name)) return error(id, -32602, 'No hay esa herramienta.');
      const r = await usar(await mesa, params.name as string, params.arguments ?? {});
      const content: object[] = [{ type: 'text', text: JSON.stringify(r.ok ? r.datos : { errores: r.errores }) }];
      if (r.ok && r.vista?.png) content.push({ type: 'image', mimeType: 'image/png', data: Buffer.from(r.vista.png).toString('base64') });
      return manda({ id, result: { content, isError: !r.ok } });
    }
    default: return error(id, -32601, 'No existe ese método.');
  }
}

let junta = '', saltar = false;
process.stdin.setEncoding('utf8');
process.stdin.on('data', (trozo: string) => {
  junta += trozo;
  for (let n = junta.indexOf('\n'); n >= 0; n = junta.indexOf('\n')) {
    const linea = junta.slice(0, n).trim();
    junta = junta.slice(n + 1);
    if (saltar) { saltar = false; continue; }
    if (linea.length > LINEA_MAX) error(null, -32600, 'Es demasiado grande.');
    else if (linea) void atender(linea).catch((e) => console.error(e));
  }
  // una línea sin fin no puede llenar la memoria
  if (junta.length > LINEA_MAX) { if (!saltar) error(null, -32600, 'Es demasiado grande.'); saltar = true; junta = ''; }
});
// al cerrarse la entrada, lo que ya se pidió termina de contestarse y el proceso sale solo
mesa.catch((e) => { console.error(e); process.exit(1); });
