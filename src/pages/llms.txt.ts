// Guía para agentes de IA (formato llms.txt): cómo armar un diseño y entregarlo como enlace, sin abrir el editor. Todo sale de las listas
// del editor al armar el sitio: no hay que mantenerla a mano.
import { JUEGOS, PREGUNTAS, REGLAS, TEMAS } from '../lib/agente/opciones';
import { HERRAMIENTAS } from '../lib/agente/herramientas';
import { enlacePedido } from '../lib/agente/pedido';
import { base } from '../lib/materials';
import type { APIRoute } from 'astro';

const bloque = (o: unknown) => `\`\`\`json\n${JSON.stringify(o)}\n\`\`\``;

export const GET: APIRoute = ({ site }) => {
  const url = (p: string) => new URL(base(p), site).href, editor = url('botones/');
  const ejemplo = { plantilla: 'fiesta-foto-numero', textos: { Nombre: 'Ximena' } };
  const va = (v: Record<string, string>, textos?: Record<string, string>) => ({ plantilla: 'col-ruta-viaje', ajustes: v, ...(textos ? { textos } : {}) });
  const juego = { nombre: 'Viaje al norte', columnas: 2, piezas: [va({ paisaje: 'costa', clima: 'neblina' }, { Lugar: 'LIMA', Distancia: '0 km', Altura: '150 m' }), va({ lleva: 'foto', paisaje: 'lomas' }), va({ paisaje: 'seco', clima: 'sol' }, { Lugar: 'PIURA', Distancia: '973 km', Altura: '30 m' }), va({ lleva: 'foto', paisaje: 'seco', clima: 'sol' })] };
  const suelto = {
    medida: 'round', nombre: 'Cumple de Ximena', operaciones: [
      { hacer: 'fondo', cambios: { kind: 'solid', a: '#1d3557' } },
      { hacer: 'agregar', tipo: 'dibujo', dibujo: 'dibujo-llama', largo: 26, cambios: { y: 1, illo: { line: '#f4ede1' } } },
      { hacer: 'agregar', tipo: 'texto', cambios: { name: 'Nombre', text: 'XIMENA', font: 'Anton', size: 8, color: '#f4cc2e', y: -20.5, curve: 98 } },
    ],
  };
  return new Response(`# qillqa

> Editor gratis para diseñar botones, stickers, polos, gorros, vinilos, cartas y láminas. Todo se guarda en el navegador de la persona: no hay cuenta ni servidor.

Si eres un agente, tú armas el diseño y la persona lo abre en el editor, lo ve y decide si lo guarda.

## Antes de diseñar: pregunta

${PREGUNTAS.map((r) => `- ${r}`).join('\n')}

## Tres formas de usarlo

1. Con un enlace (sirve siempre): escribe el diseño en JSON, ponlo en el enlace y dáselo a la persona.
2. Con herramientas en la página: en un navegador con WebMCP, ${editor} ofrece ${HERRAMIENTAS.map((h) => h.nombre).join(', ')}.
3. Con un servidor MCP en la computadora de quien tiene el repositorio: trae las mismas herramientas y además ve la imagen.

## El enlace

\`${editor}#d=<JSON>\`, con el JSON codificado con encodeURIComponent. También se puede pegar el JSON solo en «Más» → «Abrir código o archivo…».

Desde una plantilla, con sus textos (los rótulos están en la lista de plantillas):

${bloque(ejemplo)}

${enlacePedido(ejemplo, editor)}

Desde cero:

${bloque(suelto)}

Varias piezas que van juntas, con la carretera que pasa de una a otra:

${bloque(juego)}

${enlacePedido(juego, editor)}

Campos: plantilla o proyecto (id), piezas (un juego: cada una con sus propios campos, y «columnas» para acomodarlas), o solo medida para empezar en blanco; con una plantilla, «medida» elige otra de las que admite (para pasarla a otro producto, la operación medida); corte (solo stickers); textos (rótulo → texto; en un proyecto, en todas las piezas que tengan ese rótulo); colores (color → color); nombre; ajustes y via (solo en una plantilla que se configura); operaciones (en orden, sobre la pieza). Si algo no existe o se sale de rango, el editor lo dice y no abre nada: usa solo lo que está en esta guía.

## Varias piezas juntas

${JUEGOS.map((r) => `- ${r}`).join('\n')}

## Una plantilla para todo un viaje

${bloque(TEMAS.viaje.da())}

## Reglas

${REGLAS.map((r) => `- ${r}`).join('\n')}
- No prometas que se ve bien si no lo has visto: dile a la persona que lo revise antes de imprimir.

## Operaciones

${bloque(TEMAS.operaciones.da())}

## Campos de cada capa

${bloque(TEMAS.campos.da())}

## Letras

${bloque(TEMAS.letras.da())}

## Figuras, formas y motivos

${bloque({ ...(TEMAS.figuras.da() as object), ...(TEMAS.tejidos.da() as object) })}

## Medidas y productos

${bloque(TEMAS.medidas.da())}

## Marcos

${bloque(TEMAS.marcos.da())}

## Listas

- [Plantillas y proyectos](${url('plantillas.txt')}): id, ocasión, medidas y rótulos de cada una
- [Dibujos y paletas](${url('dibujos.txt')}): id de cada uno
`, { headers: { 'content-type': 'text/plain; charset=utf-8' } });
};
