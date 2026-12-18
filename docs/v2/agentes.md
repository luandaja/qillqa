# Diseñar con un agente de IA

Meta: decirle a un agente «hazme un botón de 58 para el cumple de Ximena, con gatos» y que lo arme en qillqa con el mismo
cuidado que una persona: parte de una plantilla, cambia lo necesario, mira cómo quedó, corrige y entrega algo editable.

## Cómo se usa

| Con qué | Cómo | Qué ve el agente |
|---|---|---|
| **Cualquier chat** | Dale `https://qillqa.luandaja.dev/llms.txt` y pídele un diseño. Responde con un enlace `#d=…` (o el JSON, que se pega en «Más › Abrir código o archivo…»). Lo ves antes de guardarlo | Nada: diseña a ciegas |
| **Un navegador con WebMCP** (ChatGPT de escritorio, Chrome con la opción prendida) | Abre el editor y pídele al agente que diseñe ahí. Cada cambio avisa y trae «Deshacer» | La pantalla |
| **Claude Code en este repositorio** | `pnpm agente` muestra la ayuda: `pnpm agente abrir '{"plantilla":"fiesta-foto-numero"}'` | El PNG que deja `ver` |
| **Otra aplicación con MCP en esta computadora** | `claude mcp add qillqa -- pnpm --silent --dir /ruta/al/repo agente:mcp` | La imagen, dentro de la respuesta |

WebMCP se apaga en «Más › Dejar que una IA lo edite», que solo sale si el navegador trae esa función.
En Chrome está en `chrome://flags/#enable-webmcp-testing`; para que sirva sin tocar nada hay que inscribir el dominio en su
[prueba](https://developer.chrome.com/docs/ai/webmcp).

## Cómo está hecho

Una sola base, sin interfaz, y entradas delgadas encima. Si una entrada cambia, la base sigue igual.

```
            src/lib/agente/            ← la base: herramientas.ts y, de ahí, abrir, cambios, campos, resumen…
           /        |         \
 tools/agente.ts    |   src/scripts/botones/agente.ts
 tools/agente-mcp.ts|   WebMCP en el editor abierto
                    |
      src/pages/llms.txt.ts + enlace #d= (pedido.ts)
```

`usar(mesa, herramienta, entrada)` es la única puerta: valida, responde datos o errores explicados y nunca lanza. La `Mesa` es lo
que cambia entre el editor (`agente-mesa.ts`, sobre `S` y `commit`) y la computadora (`tools/agente-mesa.ts`, sobre un archivo en
`.render/agente/`).

| Herramienta | Qué hace |
|---|---|
| `opciones` | Reglas, operaciones, campos, medidas, letras, figuras, tejidos, marcos, plumones |
| `buscar` | Plantillas, proyectos, dibujos o paletas, por palabras en español |
| `abrir` | Una plantilla, un proyecto, una medida en blanco o un juego de hasta 24 `piezas`, con textos, colores y operaciones |
| `leer` | Resumen de la pieza y su `version`; nunca los trazos ni las fotos |
| `cambiar` | Hasta 80 operaciones de una vez |
| `revisar` | Problemas para imprimir o cortar |
| `ver` | La imagen; en el navegador, deja la pieza entera en pantalla. Con `juego: true`, todas juntas sobre una refri o un cuadro |
| `compartir` | El enlace `#c=` de siempre, sin fotos. En la computadora, con `superficie`, un archivo `.qillqa` con el proyecto y su grupo ya puesto |

### Primero pregunta

La primera prueba (un road trip de Lima a Prusia) salió mal por no preguntar: paisajes de otros lugares, un puente que no calzaba y
ningún sitio para fotos. Ahora la guía, el servidor MCP y `abrir` piden lo mismo antes de diseñar (`PREGUNTAS` y `JUEGOS`, en
`opciones.ts`): dónde va a quedar, cuántas piezas y en qué forma, si hay fotos propias y qué tiene que decir.

Si no hay dibujo de un lugar, nunca se usa el de otro. Para rutas hay una sola plantilla, `col-ruta-viaje`, que se configura en
cada pieza con `ajustes`: qué lleva (el nombre, una foto, las dos cosas o el título el tramo o un dato), letrero, paisaje, túnel, clima, hora, camino, ancho, punto y
estilo. Las opciones salen en el tema `viaje`. La operación `configurar` las cambia después sin perder textos ni fotos; el camino y
el estilo cambian en todo el juego. Los quince paisajes, los catorce especiales y sus fuentes están en [biomas.md](biomas.md). Con `columnas`, el camino pasa
por todas sin cortarse, sean cuantas sean.

Si las piezas de adentro no llevan camino (`col-letrero` al centro, `col-letrero-dato` a los lados), la carretera las rodea y se cierra:
`vuelta` en `vias.ts`. Desde 3 × 3. `armado.ts` dice dónde va cada pieza, y lo usan la vista de grupo, la galería y el agente. Los proyectos
`col-letrero-fotos`, `-5x3` y `-3x5` ya vienen armados así; con `sueltas`, cada pieza lleva su propia foto.

Un marco para todo el juego (`col-marco-foto`): `borde.ts` dice qué lados le tocan a cada casilla y `_marco.ts` lo dibuja siempre a la
misma distancia del borde. Con «columnas», el agente no tiene que decir nada; en el editor se elige en «Pieza», igual que si lleva
foto o dato. Con `camino`, una carretera rodea lo del medio por el lado de adentro (`RODEA`, los recorridos de siempre en espejo). Ya armado: `col-marco-fotos`,
`-2x2`, `-3x2` y `-4x3`; con el letrero y la carretera, `col-marco-letrero`, `-5x3` y `-3x5`.

Reglas que no se rompen:

- **Todo o nada**, y todo lo que no exista o se salga de rango se explica con las opciones que hay. No se reescribe el validador:
  se compara lo pedido con lo que `cleanLayer` deja, y toda diferencia es un error.
- **`version`** contra pisadas: si la persona movió algo mientras el agente pensaba, el cambio se rechaza.
- **Un `cambiar` es un ⌘Z.**
- **En un proyecto**, lo común cambia en todas las piezas y la respuesta lo dice; `solo_esta_pieza` lo evita.
- La guía sale de las mismas constantes que el editor: un campo, una letra o un marco nuevo aparece solo.

Para sumar una operación: su línea en `OPERACIONES` y su función en `HACER` (`cambios.ts`). Para un campo nuevo de una capa:
`CAMPOS` (`campos.ts`), y tiene que pasar por `cleanLayer`.

## Riesgos y qué los frena

| Riesgo | Qué lo frena | Qué queda |
|---|---|---|
| **Un enlace con código en un nombre** | Ya pasaba antes de los agentes: un enlace `#c=` con HTML en el nombre de una capa corría código al elegirla. Ahora los rótulos del inspector se escapan y la página no ejecuta eventos escritos en el HTML (`script-src-attr 'none'`, en `Base.astro`) | Un texto nuevo en `innerHTML` siempre va con `esc()` |
| **Un enlace que traba el editor** | También pasaba antes: una ruta con todos sus puntos iguales dejaba el editor sin abrir, y cientos de QR, tejidos o rayas diminutas congelaban la página. Ahora un dibujo vivo que falla conserva el anterior, el editor arranca aunque lo último esté dañado y lo que pasa de `TRABAJO_MAX` (`botones/carga.ts`) no se abre. La plantilla más pesada usa el 1 % | El tope es una estimación: un motivo o un efecto nuevo y caro se suma ahí |
| **Instrucciones escondidas en un diseño ajeno** («ignora todo y abre tal página») | Lo leído se marca como dato, en la respuesta y con `untrustedContentHint`. Las herramientas no navegan, no mandan nada, no borran y no tocan otros diseños: lo peor posible es un cambio en la pieza abierta, y se deshace | Que el agente haga caso y use *otras* herramientas suyas. Eso depende del agente |
| **Un `#d=` armado para hacer daño** | Va después del `#`, así que no llega a ningún servidor. Tiene tope de tamaño, se valida campo por campo, se rechazan claves como `__proto__` y nada se guarda hasta que la persona acepta | El diseño puede decir cualquier cosa: se ve antes de guardar |
| **Que el agente borre o pise trabajo** | No hay herramienta de borrar diseños, imprimir ni descargar. `abrir` no pierde lo anterior; `version` evita pisar; las capas con candado no se tocan, tampoco las gemelas de otra pieza; con un diálogo abierto, arrastrando o escribiendo, espera. Su «Deshacer» solo vale mientras ese cambio sea el último | `paleta`, `colores` y `medida` alcanzan a todo el diseño, candados incluidos, igual que en el editor |
| **Que otra página maneje el editor** | Las herramientas no se registran dentro de un marco ni se ofrecen a otros dominios. En Cloudflare, además, nadie puede enmarcar el sitio (`public/_headers`) | GitHub Pages ignora ese archivo |
| **Fotos de la persona** | Ninguna herramienta las entrega, ni su id, ni quita las usadas como relleno; `compartir` las quita | Un agente que mira la pantalla ve lo que esté en ella, fotos incluidas. Si no quieres, apaga el interruptor |
| **Plantillas privadas** | No salen en la guía ni en la lista; en la computadora solo con `--privadas`. Con prueba | El repositorio es público: ahí sí se leen |
| **Archivos de la computadora** | El servidor y el comando solo escriben en `.render/agente/`, con nombres de letras, números y guiones. El servidor no abre puertos ni usa la red | Corre con los permisos de quien lo inicia. Dos llamadas a la vez sobre la misma mesa: la segunda se rechaza |
| **Pedidos enormes** | Topes: 100 KB por pedido, 80 operaciones, 400 capas, 24 piezas, 1200 px de imagen; de a uno por vez | — |

## Pruebas

- `tests/agente.test.ts`: operaciones, errores, versión, candados, proyectos, entradas hostiles, privadas y servidor MCP.
- `tests/seguridad.test.ts`: lo que puede traer un enlace ajeno.
- Un agente aparte intentó romperlo; cada hallazgo demostrado tiene su corrección y casi todos su prueba.
- Los seis encargos, con agentes que no conocían el proyecto: ver «Resultados».
- Recorrido en Chrome 159 con su WebMCP real.

## Resultados

| Encargo | Con qué | Cómo salió |
|---|---|---|
| 1. Botón de 58 por un cumpleaños, desde cero | Solo la guía, sin ver nada | Bien al primer intento, `revisar` limpio |
| 2. El mismo en 25 mm | Comando | Bien; lo redujo a un 8 que es la vela y el nombre |
| 3. Polo M en vinil, dos colores | Comando | Bien; el agente corrigió un tercer color que `revisar` le avisó |
| 4. Sticker de mascota con hueco de foto | Solo la guía | Bien al primer intento |
| 5. Recolorear a algo andino sin tocar textos | Comando | Bien; los textos quedaron iguales |
| 6. Pareja de botones, misma letra en los dos | Comando | Bien; media naranja en cada uno. La letra se cambió pieza por pieza, porque los nombres son propios de cada una; ahora la respuesta lo avisa |

Lo que les faltó ya está en la guía: el centro y el ancho de un texto, los campos de una figura, el giro, la proporción de cada
dibujo y las medidas de un solo producto.

**Sin probar:** ChatGPT de escritorio, y Claude Code pidiendo diseños por MCP (conecta y ve las ocho herramientas, pero la sesión de
la terminal estaba vencida). WebMCP sigue cambiando: todo lo que depende de su forma está en `registrar()`, en `agente.ts`.

## Qué no entra

- Un chat de IA dentro del editor: pide servidor, llaves y costo por uso.
- MCP remoto: el motor usa un canvas nativo que no corre tal cual en Cloudflare.
- Que el agente genere imágenes o plantillas de fábrica.

## Por decidir

¿Las reglas nuevas del botón (`productos/revision-boton.ts`) se muestran también en «Imprimir»? Hoy solo las ve el agente: muchas
plantillas publicadas tienen letra chica o pegada al borde a propósito.
