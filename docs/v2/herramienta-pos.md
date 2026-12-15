# v2 · La herramienta para generar productos

## En una frase

qillqa v2 es el mismo editor de botones, pero se empieza eligiendo **qué producto** se va a hacer. La plantilla ya viene ajustada a ese producto, se personaliza una vez (y, si hace falta, se multiplica en lote) y sale el archivo que Design Space corta bien a la primera, acompañado de la receta del material. No hay que rediseñar nada en Design Space.

Lo que existe hoy, verificado en el código, y que hay que tener en cuenta:

- `SHAPES` (src/lib/botones/config.ts) tiene solo `square` (60/50) y `round` (69/58). `paint()` arranca con `SHAPES[d.shape].side` (model.ts:1082).
- `cutSvg` (sheet.ts:112-113) solo escribe `<circle>` o `<rect>`. El corte se alinea con `print.nudge` [2.5, 0] y un desplazamiento manual, sin marcas de registro: no es Print Then Cut.
- `Background.kind` solo admite `solid | gradient | pattern` (model.ts:148). `Fill.kind` (model.ts:83) sí tiene `none`, pero el fondo no.
- El autoajuste de texto (`fitText`) solo está en `src/scripts/workbench.ts`, que trabaja sobre SVG. El editor de botones no achica textos.
- `FIGURES` tiene 31 figuras, entre ellas rectángulo, redondeado, triángulo, ticket, escudo, nube, gota, globo, corazón y estrella. `recolor.ts` da 4 variantes (`VARIANTS = 4`) por paleta, y hay unas 40 paletas.
- SHAPES, ShapeId y `.shape` aparecen en 28 archivos. Hay 132 plantillas, en 13 sets.

## El flujo de quien diseña

1. **¿Qué vas a hacer?** Se elige el producto en una galería (botón, sticker, imán, etiqueta, tag, topper, marcapáginas, calcomanía, colgador, polo, taza…). La medida trae un valor sugerido y se puede cambiar después desde una pastilla «Producto · medida» sobre el lienzo, como hoy se elige cuadrado o círculo.
2. **Plantilla.** El panel muestra solo las plantillas que calzan en ese producto (`fits`), ya dibujadas a esa medida. Las que no calzan se ven apagadas y dicen por qué.
3. **Personalizar.** Todo lo que ya existe: paleta, fotos con estilos, quitar fondo, textos en arco, marcos, tejidos. Los textos marcados como campo (nombre, edad, año) se piden en un formulario corto.
4. **Multiplicar (opcional).** Se pega una lista o se elige un rango (1–24, meses, libros de la Biblia). Sale una pieza por fila y el texto se achica si no cabe.
5. **Revisar.** Un semáforo junto a «Producir» muestra los avisos, cada uno con «Ir a la capa» y, cuando se puede, «Arreglar».
6. **Mesa de producción.** Se juntan piezas de distintos productos y se elige la salida según el modo: hoja calibrada (botones), PNG para Print Then Cut, PNG por color (vinil o HTV), etc. La herramienta dice cuántas hojas o tapetes salen.
7. **Descargar el paquete.** Es un zip con un archivo por material y operación, más una receta en texto, por ejemplo: «HTV Negro · Cortar · activar Espejo en Design Space · 254×80 mm · tapete 12×12 · 150 °C 15 s». De ahí se pasa a Design Space y a la Maker 5.

En la v2.0 los pasos 1 y 6 son mínimos: el producto es «familia + medida» y la salida es «hoja calibrada o PNG para Print Then Cut». El flujo completo llega en la v2.2.

## Funciones de la herramienta

Los cinco POs propusieron unas 48 funciones; fusionadas quedan 16 y 4 transversales. Están ordenadas por **índice = productos que destraba ÷ esfuerzo**, con S=1, M=2, L=4 y XL=8.

| # | Función | Qué hace | Cómo se construye sobre el motor actual | Esf. | Destraba | Versión mínima | Índice |
|---|---|---|---|---|---|---|---|
| 1 | **Borde troquelado y PNG con alfa** | Con el fondo transparente, pone un borde blanco de N mm alrededor del diseño y exporta un PNG con alfa. Design Space corta por el borde del alfa en Print Then Cut. | Agregar `kind: 'none'` a `Background`, como ya tiene `Fill`. La máscara sale de `paint()`, se dilata con una transformada de distancia (no con el `grow()` cuadrado de `illoParts`) y se pinta en blanco debajo. La exportación PNG sale de `downloadPng` (print.ts:158). No toca `SHAPES`. | S | 9: Stickers sueltos y en pack, Cake / cupcake toppers impresos, Tags de regalo y de nombre, Llaveros (impreso), Props para fotos, Recuerdo turístico Cusco, Productos para fechas peruanas, Recuerdos de bautizo…, Etiquetas en set (con una figura `rect` como pieza) | Dilatación raster y PNG, sin vectorizar. Las etiquetas y los marcapáginas son una figura `rect` o `rounded` sobre el lienzo cuadrado. | 9 |
| 2 | **Vinil y HTV por color** | Separa el diseño en un PNG negro sobre transparente por cada rollo, todos del mismo tamaño y con el mismo recuadro de pelado (sirve de registro). El fondo cuenta como superficie y se descarta. Cada capa de abajo crece 1 mm bajo la de arriba. Eco y contorno desfasado salen de la misma máscara. Marca qué plantillas no se pueden cortar. | Render con `paint()` a 300 dpi y cada píxel al color más cercano de `colorsOf(d)` (recolor.ts). La paleta se mapea a `CRICUT.vinilo` (materials.ts) y los hex casi iguales se juntan. El weld sale solo, porque todo es una máscara. Un chequeo estático marca como no vinilables los fondos `pattern`, `gradient`, las fotos sin posterizar y los emoji Fluent (`recolor:false`). El espejo lo hace Design Space y lo pide la receta. | M | 17: Calcomanía de carro de vinil, Tazas, copas y pouches con vinil, Vasos de damas de honor en pack, Colgador de puerta redondo, Plato redondo decorativo, Adornos navideños, Window clings, globos y frascos, Polos con HTV, Bodies de bebé, Polerones, Repasadores y delantales, Gorras y sombreros, Bolsas y accesorios, Koozies y porta-hielitos, Cojines, medias navideñas y mantas, Polos y botones de promoción / graduación, Letreros (madera, acrílico, marco) | Solo tipográficas e íconos teñibles, con un PNG por color. **Supuesto:** que Design Space trace bien un PNG por color. Se verifica en el paso 0. | 8,5 |
| 3 | **Lote y campos** | Cualquier texto puede ser un campo (`{nombre}`, `{año}`). Se pega una lista o se elige un rango o una lista fija, y sale una pieza por fila, con el texto achicado a la zona segura y avisos para los que no caben. | `TextLayer.bind` y `Design.batch {fields, rows}` (un solo modelo: `var`, `vars` y `bind` eran lo mismo). Cada fila es un Stamp virtual en print.ts (`stampsOf`); no se crean N diseños en IndexedDB. **El autoajuste no existe en el editor:** se escribe con `measureText` contra `layerBox` y `print.safe`, tomando la lógica de `fitText` de workbench.ts. `share.ts` y `upgrade()` validan `bind`. Las 6 plantillas con «2026» escrito a mano pasan a `{año}`. | M | 14: Etiquetas en set, Tags de regalo y de nombre, Kit de fiesta / recuerdos impresos, Tabs para Biblia / planner, Calendario de adviento, Vasos de damas de honor en pack, Koozies y porta-hielitos, Banderines de fieltro / yute, Cojines, medias navideñas y mantas, Recuerdos de bautizo…, Polos y botones de promoción / graduación, Repasadores y delantales, Bodies de bebé, Pluma (tarjetas, sobres, notas) | Una variable, solo en texto recto. El texto en arco y varias columnas vienen después. | 7 |
| 4 | **Hoja mixta para Print Then Cut** | Junta piezas de distintas medidas y productos en un PNG del área de Print Then Cut, con la medida en el nombre del archivo (`stickers-cusco_171x235mm.png`) y una receta («subir, ancho = 171 mm, sin sangrado»). Los botones siguen saliendo en la hoja calibrada de hoy. | Se reemplaza `slotsOf(side)` (grilla de una sola medida) por un acomodo por estantes de cajas w×h. Se reusan `Stamp`, `perSheet`, `sheetsOf`, «llenar la hoja», `toneForPrint` (que hoy no se aplica al PNG) y `zipBytes`. `print.ts` deja de filtrar por `kind === S.d.shape` y agrupa por salida. El área va como dato en config.ts. | M | 13: Stickers sueltos y en pack, Etiquetas en set, Cake / cupcake toppers impresos, Tags de regalo y de nombre, Kit de fiesta / recuerdos impresos, Marcapáginas, Calcomanía de carro impresa, Tabs para Biblia / planner, Calendario de adviento, Props para fotos, Recuerdo turístico Cusco, Recuerdos de bautizo…, Productos para fechas peruanas | Estantes por caja y un PNG por hoja, sin optimizar huecos. **Supuesto:** el área de 171×235 mm. Se mide en la Maker 5. | 6,5 |
| 5 | **Familia redonda y cuadrada a cualquier medida, con plantillas escaladas** | El botón de 58 mm se abre como calcomanía de 90 mm, topper, llavero, badge reel de cara chica, plato de 250 mm o colgador de 300 mm, con el texto en arco en su lugar. | Primer paso del catálogo: un producto es `{familia: round|square, side, face}`, y `SHAPES` se genera desde ahí. Las plantillas corren a la medida del botón y un adaptador escala las capas con `scaleLayer()` (group.ts, que ya escala el texto en arco) con k = cara / 58. `geo(fr, shape, k)` de frames.ts ya recibe un factor. Se agrega `Template.fits[]`. No hay w≠h todavía, así que paint, frames y stage no cambian de geometría. | M | 10: Calcomanía de carro impresa, Cake / cupcake toppers impresos, Llaveros, Adornos navideños, Recuerdo turístico Cusco, Productos para fechas peruanas, Recuerdos de bautizo…, y con #2: Colgador de puerta redondo, Plato redondo decorativo, Polos y botones de promoción / graduación | Escala uniforme, con un piso de trazo de 0,5 mm impreso y 1 mm en vinil. | 5 |
| 6 | **Contenido que falta** | 6 a 8 plantillas rectangulares escritas a mano (despensa, tag con ojal, marcapáginas, tab, banderín, tarjeta de adviento, letrero de nacimiento, receta) y unas 10 de bautizo, primera comunión y quinceaños. Hoy hay 0 de esas y 4 de baby shower. | Usan `asset()`, `text()`, `shape()` y `photo()` de kit.ts, con los PATTERNS como fondo. No hay motor de recetas por zonas. | M | 9: Etiquetas en set, Marcapáginas, Tabs para Biblia / planner, Tags de regalo y de nombre, Banderines de fieltro / yute, Recuerdos de bautizo…, Kit de fiesta / recuerdos impresos, Calendario de adviento, Letreros | En la v2.0 se escriben sobre el lienzo cuadrado, con una figura como pieza. Pasan a w×h en la v2.2. | 4,5 |
| 7 | **Colecciones y calendario de ocasiones** | Un «Pack Navidad 8 stickers» o un «Kit cumpleaños» cambia de paleta de una vez y comparte los campos (nombre, edad). La portada avisa, por ejemplo, «Fiestas Patrias en 23 días». | `Collection = {items: {template, product, qty}[], palette, fields}` en templates/collections. Se agregan roles fijos de color en recolor.ts (texto = oscuro, fondo = medio 1), porque hoy recolorea por luminancia dentro de cada diseño y el pack sale incoherente. `occasion` pasa de texto libre a un catálogo con fecha o regla. | M | 7: Stickers sueltos y en pack, Kit de fiesta / recuerdos impresos, Recuerdo turístico Cusco, Productos para fechas peruanas, Recuerdos de bautizo…, Polos y botones de promoción / graduación, Adornos navideños | Pack = la lista de plantillas de una ocasión con la misma paleta, sin roles. | 3,5 |
| 8 | **Catálogo w×h con contornos de corte** | Lienzo de ancho por alto con contorno de rectángulo, óvalo, redondeado o figura, agujeros (borla, argolla, ranura de crayones, palito), línea de doblez y línea de perforación como capas aparte. | `Product = {id, family, w, h, face, safe, bleed, outline, holes[], score[], modes[], sheet}`. `Design.product` reemplaza a `shape`, y `square`/`round` quedan como alias en `upgrade()` y `share.ts` (SHARE_VERSION nueva). Pasan de `side` a w×h: `paint` (translate side/2), `paintBackground`, `drawPattern` (radio = hypot(w,h)/2), `paintGuides`, el imán de stage.ts y los máximos del inspector. El contorno es un `d` que se usa como `Path2D` para recortar y que se escribe tal cual en el SVG de corte. Los marcos de frames.ts se ocultan cuando w≠h. | L | 12: Etiquetas en set, Marcapáginas, Tags de regalo y de nombre, Tabs para Biblia / planner, Kit de fiesta / recuerdos impresos, Banderines de fieltro / yute, Páginas para colorear, Calendario de adviento, Llaveros, Cake / cupcake toppers impresos, Letreros, Recuerdos de bautizo… | Sin marcos en w≠h y con contornos solo de `FIGURES`. **Supuesto:** que Print Then Cut corte los agujeros interiores del alfa. | 3 |
| 9 | **Foto a 1–3 tintas y silueta** | La foto pasa a 1, 2 o 3 rollos con un control de detalle. Con el fondo quitado, sale una silueta sólida. La letra a mano sale de un umbral más una limpieza. | Se reusan el ajuste previo de `filterPixels()` y el umbral del modo esténcil. Lo nuevo es cuantizar en Lab (k-means) con tintas fijas en colores Cricut, más una apertura/cierre y la eliminación de motas. El modo «póster» no sirve: cuantiza por canal (27 colores con 3 niveles). La salida pasa por #2. | M | 5: Silueta desde foto, Letra a mano a SVG, Tabla de picar / tabla de receta, Polos y botones de promoción (escudo del colegio), Letreros | Umbral global y limpieza. Sin enderezar la hoja ni umbral adaptativo. | 2,5 |
| 10 | **Foto dentro de letras** | Se escribe «PAPÁ» y la foto rellena las letras, también en arco. | `Surface kind 'photo'` ya existe para figuras e íconos teñidos. Se agrega a `TextLayer`: el texto se pinta como máscara en un canvas aparte y se compone la foto encima. `paintText` pinta letra por letra con contorno y sombra, así que no es trivial. | S/M | 3: Foto dentro de letras, Imanes de refri (familia), Letreros | Texto recto, sin sombra, junto con #1. | 2 |
| 11 | **Trazador propio a SVG en mm** | Convierte cualquier máscara en paths cerrados (`fill-rule=evenodd`), con límite de nodos, eliminación de motas y aviso de partes más finas que el mínimo. | Módulo puro src/lib/trace/ (marching squares, Douglas-Peucker y ajuste a Bézier), probado con node:test como tests/filters.test.ts. Nada de potrace (GPL): se escribe propio o se usa imagetracerjs (Unlicense). `cutSvg` pasa a escribir `<path>`. | L | 8: Esténcil, Papel en capas / 3D, Fieltro, Letra a mano a SVG, Silueta desde foto, Calcomanía de carro de vinil, Polos con HTV, Foto en espiral | Solo se construye si el paso 0 muestra que el trazado de Design Space no alcanza o hacen falta puentes o capas. | 2 |
| 12 | **Esténcil con puentes** | Detecta las islas (el centro de la o, la a, la B) y les pone puentes de 1,5 mm, con un marco de máscara de 25 mm o más. | Usa el árbol de contornos de #11: un agujero dentro de un agujero es una isla, y se le resta una barra. | M | 4: Esténcil, Letreros (madera pintada), Tumblers (decapado), Banderines de yute | Fuentes esténcil OFL en el selector, sin algoritmo. | 2 |
| 13 | **Envolturas cilíndricas y patrón repetido** | Lata de 16 oz y taza con la zona del asa: se diseña sobre la tira plana. «Repetir en patrón» toma un asset o una foto recortada y llena la tira en grilla o medio salto, cerrando justo en la circunferencia. | Necesita #8 (w×h). El patrón es un `Surface` nuevo, «motivo propio», junto a los 20 tejidos (`fillCanvas`, `tile`, `rot`), con semilla. Sublimación: PNG o PDF en espejo con `ctx.scale(-1,1)` en `pageOf()` y un tono propio. Vinil: por #2. | L | 6: Vasos tipo lata de vidrio con patrón, Tazas, copas y pouches con vinil, Sublimación, Mascota en patrón, Tumblers (recto), Cojines, medias navideñas y mantas | Solo el cilindro recto, sin deformar. El cono queda fuera. | 1,5 |
| 14 | **Capas físicas** (papel 3D, fieltro) | Una pieza por color, ordenadas de la base a la superficie, con 1,5 mm de desfase, dos agujeros de registro y una guía de armado en PDF. | Sobre #2 y #11. Las partes `body`, `accent` y `line` de `illoParts()` ya separan las ilustraciones. La guía usa `pdfBytes`. | L | 5: Papel en capas / 3D, Fieltro, Toppers en capas, Banderines en capas, Tarjetas (vitral) | Un PNG por capa con desfase, sin registro. | 1,25 |
| 15 | **Trazo de una línea** (pluma, grabado, foil) | Fuentes de un solo trazo, relleno rayado y la línea central de la letra a mano o de las ilustraciones. | Paths abiertos; esqueletización (Zhang-Suen) de la máscara `line`. **Se bloquea** hasta verificar que Design Space respeta los paths abiertos y qué herramientas acepta la Maker 5. | L | 5: Pluma, Grabado, Foil, Tags («para/de»), Páginas para colorear | No se hace sin la verificación. | 1,25 |
| 16 | **Geometría generada** (rompecabezas, espiral) | Rompecabezas: N piezas con encastre dentro de cualquier contorno. Espiral: una espiral de Arquímedes cuyo grosor sigue la luz de la foto, en una sola pieza. | Vector puro con semilla, exportado como `cutSvg`. La luminancia sale de `filterPixels()`. | L | 3: Rompecabezas con foto, Rompecabezas y props en madera/chipboard, Foto en espiral | Rompecabezas en cartulina por Print Then Cut. | 0,75 |

**Transversales** (no destraban productos por sí solas, pero entran en las entregas):

- **T1 · Revisión antes de cortar.** S en la versión mínima y M en la completa. La mínima son 4 reglas puras sobre el modelo, probadas con node:test: texto fuera de `print.safe`, letra de menos de 3 mm, pieza más grande que el área de Print Then Cut o el tapete, y degradado, motivo o foto en modo vinil. La completa agrega grosor mínimo, islas y conteo de nodos sobre la máscara de #2 o #11. En la interfaz sigue el patrón de `say()`/`toast()` y de `select(id)`.
- **T2 · Mockups** «Ver en…» (M). Ayudan a vender, no a generar. Usan `paint()` fuera de pantalla compuesto sobre fotos propias, con una deformación senoidal para los cilindros. No se usan objetos de marcas.
- **T3 · Control de calidad plantilla × producto** (M, herramienta de desarrollo). Se agrega `--product` a tools/render-templates.ts y se cruza `layerBox` con `inside()` y `print.safe`. Calcula los `fits` en vez de escribirlos a mano, y es la red de seguridad de #5 y #8.
- **T4 · Envoltura cónica** (tumbler, L, 1 producto). Queda fuera hasta que el cilindro funcione.

## Generadores automáticos

Técnicamente casi todos son **lote + plantilla adaptada + recolor**: no son funciones aparte, son botones que arman esas tres piezas.

| Generador | Ejemplo | Se apoya en | Entrega |
|---|---|---|---|
| **Un diseño a toda su familia** | La escarapela «¡Viva el Perú!» sale como botón de 58 mm, imán, badge reel, calcomanía de 90 mm y sticker troquelado. En v2.1 suma el colgador de 30 cm en vinil y el polo HTV. | #5, #1, #2 | v2.0, ampliado en v2.1 |
| **Lista o rango a lote** | Se pegan 6 nombres y salen 6 tags. «1–24» da el adviento, «Mes 1…12» los bodies de hitos, los 66 libros las tabs y «Mesa 1…15» una boda. Las listas fijas son datos. | #3, #4 | v2.0 |
| **Pack por ocasión y paleta** | «Fiestas Patrias + paleta rojo-blanco» da 12 stickers distintos con marco escarapela o wiphala en un solo PNG de Print Then Cut. | #1, #4, #7 | v2.0 simple, roles de color en v2.2 |
| **Variantes de paleta en grilla** | El imán de la llama en 8 paletas, para que la clienta elija por WhatsApp. En vinil, filtrado a los rollos que se tienen en casa. | recolor.ts (`VARIANTS`), #2 | v2.0, filtro por rollos en v2.1 |
| **Matriz Cusco** | 36 dibujos × marcos andinos × {CUSCO, QOSQO, PERÚ, Machu Picchu}. T3 descarta lo que se sale de la zona segura y quedan unos 30 imanes y stickers curados. | T3, #5 | v2.0 (contenido) |
| **Palabra a piezas** | «FELIZ CUMPLE» da 11 banderines triangulares alternando los colores medios de la paleta. | #3 (filas = letras), figura `triangulo`, #1 | v2.0 impreso, HTV en v2.1, fieltro en v2.4 |
| **Efectos de vinil en un toque** | «Summer» en eco ×3 con tres rollos, o «Hello Pumpkin» con un contorno desfasado de 2 mm como base. | Dilatación de la máscara de #2 | v2.1 |
| **Foto a kit** | La foto del perro da un sticker troquelado, una silueta en vinil negro, un esténcil de 2 tintas y, después, el patrón para medias. | #1, #9, #2; #13 y #16 más tarde | v2.1, se completa en v2.3–v2.4 |
| **Auto-umbral pensado para pelar** | Prueba varios cortes o varios K y elige el que deja menos islas y ninguna parte de menos de 0,5 mm («312 nodos · 4 piezas · OK para HTV»). | #9, T1 | v2.1 (conteo de nodos exacto con #11) |
| **«Se viene la fecha»** | El 1 de julio la portada propone la colección Fiestas Patrias con el año ya puesto. | #7, `{año}` de #3 | v2.2 |
| **Patrón que cierra en la circunferencia** | Con la lata medida en 26 cm, el tejido o la mascota se repite un número entero de veces y la unión no se nota. | #13 | v2.3 |
| **Rompecabezas paramétrico** | Corazón de 15 cm con 12 piezas sobre la foto. | #16 | v2.4 |

Se descarta el de pasar el abecedario de la abuela a una fuente: es caro y sirve para un solo producto.

## Productos por facilidad

Columnas: Mot / Sal / Edi / Con / Fot = la nota de cada PO, con todo construido. **Prom** = su promedio. **CPO** = la facilidad realista al cerrar la entrega indicada, ya corregida por el escéptico. Función = número de la tabla anterior.

| # | Producto | Mot | Sal | Edi | Con | Fot | Prom | CPO | Función clave | Entrega |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | Badge reel (porta-carné retráctil) | 5 | 5 | 5 | 5 | 5 | 5 | 5 | Ninguna: sale hoy. #5 si la cara es de 32 o 38 mm | Hoy |
| 2 | Imanes de refri | 5 | 5 | 5 | 5 | 5 | 5 | 5 | Sale hoy. Forma libre con #1; foto en letras con #10 | Hoy / v2.0 |
| 3 | Recuerdo turístico Cusco (imanes, stickers, llaveros andinos) | 5 | 5 | 5 | 5 | 5 | 5 | 4 | #1 + #4 (+ #7). El llavero acrílico es 3 | v2.0 |
| 4 | Calcomanía de carro impresa | 5 | 4 | 5 | 5 | 5 | 4,8 | 4 | #5 + #4. Hay que laminar después de cortar | v2.0 |
| 5 | Productos para fechas peruanas (Fiestas Patrias, Inti Raymi, chocolatada) | 5 | 5 | 5 | 5 | 4 | 4,8 | 4 | #5, #1, `{año}` de #3; en vinil, #2 | v2.0 / v2.1 |
| 6 | Stickers sueltos y en pack | 5 | 5 | 5 | 4 | 4 | 4,6 | 4 | #1 + #4 | v2.0 |
| 7 | Calcomanía de carro de vinil | 5 | 5 | 5 | 4 | 4 | 4,6 | 4 (hoy 2) | #2 | v2.1 |
| 8 | Etiquetas en set | 5 | 5 | 5 | 4 | 3 | 4,4 | 3,5 → 4 | #1 + #3 + #6; luego #8 | v2.0 mínima, v2.2 |
| 9 | Bodies de bebé | 4 | 5 | 5 | 4 | 4 | 4,4 | 4 | #2 + #3 | v2.1 |
| 10 | Tags de regalo y de nombre | 4 | 5 | 5 | 4 | 3 | 4,2 | 4 | #1 + #3; el ojal con #8 | v2.0, v2.2 |
| 11 | Koozies y porta-hielitos | 4 | 4 | 5 | 4 | 4 | 4,2 | 4 | #3 + #2 | v2.1 |
| 12 | Foto dentro de letras | 4 | 4 | 4 | 4 | 5 | 4,2 | 3,5 | #10 + #1 | v2.0 (al cierre) |
| 13 | Recuerdos de bautizo, baby shower y quinceaños | 4 | 5 | 5 | 4 | 3 | 4,2 | 3 → 4 con contenido | #6 + #3 + #1 | v2.0 |
| 14 | Marcapáginas | 5 | 5 | 4 | 3 | 3 | 4 | 3 → 4 | #8 (borla, doblez); mínima con figura `rect` | v2.0 mínima, v2.2 |
| 15 | Vasos de damas de honor en pack | 4 | 5 | 4 | 4 | 3 | 4 | 4 | #2 + #3 (el weld sale de la máscara) | v2.1 |
| 16 | Colgador de puerta redondo | 4 | 4 | 4 | 4 | 4 | 4 | 3 | #5 + #2. Pierde fondo y marco y pasa de 12×12 | v2.1 |
| 17 | Plato redondo decorativo | 4 | 4 | 4 | 4 | 4 | 4 | 3 | #5 + #2. Superficie curva | v2.1 |
| 18 | Repasadores y delantales | 4 | 4 | 4 | 4 | 4 | 4 | 4 | #2 + #3 | v2.1 |
| 19 | Polos y botones de promoción / graduación | 4 | 4 | 4 | 4 | 4 | 4 | 3,5 | Botones hoy + #3; el polo con #2 | v2.0 / v2.1 |
| 20 | Cake / cupcake toppers impresos | 4 | 4 | 4 | 3 | 4 | 3,8 | 4 | #1 (+ #5 para los redondos) | v2.0 |
| 21 | Páginas para colorear | 4 | 4 | 4 | 3 | 4 | 3,8 | 3 | #8 (A4 y ranuras para crayones) | v2.2 |
| 22 | Window clings, globos y frascos | 4 | 4 | 4 | 3 | 4 | 3,8 | 3,5 | #2 | v2.1 |
| 23 | Polos con HTV | 4 | 4 | 4 | 3 | 4 | 3,8 | 3,5 | #2 (eco y contorno). El leopardo es material | v2.1 |
| 24 | Banderines de fieltro / yute | 4 | 4 | 4 | 4 | 3 | 3,8 | 3,5 | #1 + #3 (palabra a letras); el fieltro con #14 | v2.0 impreso, v2.1 HTV |
| 25 | Cojines, medias navideñas y mantas | 4 | 4 | 4 | 3 | 4 | 3,8 | 3,5 | #2 + #3; las mantas con patrón, #13 | v2.1 |
| 26 | Silueta desde foto | 4 | 4 | 4 | 3 | 4 | 3,8 | 3 | #9 + #2. Quitar el fondo sigue siendo manual | v2.1 |
| 27 | Tazas, copas y pouches con vinil | 4 | 4 | 4 | 3 | 3 | 3,6 | 3,5 | #2; la envoltura con #13 | v2.1 |
| 28 | Llaveros | 3 | 3 | 4 | 4 | 3 | 3,4 | 3 (impreso redondo 4) | #1 / #5. Shrink y cuero quedan fuera | v2.0 parcial |
| 29 | Tabs para Biblia / planner | 4 | 4 | 4 | 3 | 2 | 3,4 | 3,5 | #8 + #3 con lista fija | v2.2 |
| 30 | Props para fotos | 3 | 4 | 3 | 3 | 4 | 3,4 | 3,5 (los chicos) | #1. Los grandes no caben en Print Then Cut | v2.0 |
| 31 | Adornos navideños | 3 | 3 | 4 | 4 | 3 | 3,4 | 3 | #5 + #2 + #3 | v2.1 |
| 32 | Kit de fiesta / recuerdos impresos | 4 | 4 | 3 | 3 | 2 | 3,2 | 3 | #8 + #7 + #3 | v2.2 |
| 33 | Calendario de adviento | 4 | 3 | 4 | 3 | 2 | 3,2 | 3,5 | #3 (1–24) + #8. Perforación sin verificar | v2.0 sin perforación, v2.2 |
| 34 | Tabla de picar / tabla de receta | 3 | 3 | 3 | 3 | 4 | 3,2 | 3 (monograma 4) | #2 + #9 | v2.1 |
| 35 | Letra a mano a SVG | 3 | 3 | 3 | 2 | 5 | 3,2 | 2,5 | #9; la versión de una línea, #15 | v2.1 básica, v2.4 |
| 36 | Bolsas y accesorios (tote, cartuchera, joyero) | 3 | 3 | 4 | 3 | 3 | 3,2 | 3 (tote 4) | #2. El cuero queda fuera | v2.1 |
| 37 | Placa de canción con foto | 3 | 3 | 3 | 4 | 3 | 3,2 | 3 | Plantilla nueva (#6). El código de Spotify se sube como imagen | v2.2 |
| 38 | Rompecabezas con foto | 2 | 3 | 3 | 3 | 4 | 3 | 2,5 | #16 | v2.4 |
| 39 | Letreros (madera, acrílico, marco) | 3 | 3 | 3 | 3 | 3 | 3 | 2,5 | #8 + #2; mosaicos para más de 12×24 | v2.2 |
| 40 | Gorras y sombreros | 3 | 3 | 3 | 3 | 3 | 3 | 3 | #2 | v2.1 |
| 41 | Mascota en patrón | 3 | 2 | 3 | 3 | 4 | 3 | 2,5 | #13 | v2.3 |
| 42 | Vasos tipo lata de vidrio con patrón | 3 | 3 | 3 | 2 | 3 | 2,8 | 2,5 | #13 + #2 | v2.3 |
| 43 | Sublimación (tazas, mantas, medias con foto) | 3 | 2 | 3 | 3 | 3 | 2,8 | 2 | #13. Faltan impresora y prensa | v2.3, solo si hay equipo |
| 44 | Esténcil (letreros pintados, tapetes, vidrio grabado) | 3 | 3 | 3 | 2 | 3 | 2,8 | 2,5 | #12 (fuentes esténcil antes) | v2.1 fuentes, v2.4 |
| 45 | Foto en espiral | 3 | 3 | 2 | 2 | 4 | 2,8 | 2 | #16 | v2.4 |
| 46 | Polerones | 3 | 4 | 3 | 1 | 2 | 2,6 | 3 (el gráfico) | #2. Lo viral es costura | v2.1 |
| 47 | Papel en capas / 3D | 3 | 3 | 2 | 2 | 3 | 2,6 | 2 | #14 | v2.4 |
| 48 | Pluma (tarjetas, sobres, notas) | 3 | 3 | 2 | 2 | 3 | 2,6 | 2 | #15 + #3 | v2.4, si se verifica |
| 49 | Fieltro (tablero de cuentos) | 3 | 3 | 2 | 2 | 3 | 2,6 | 2 | #14 | v2.4 |
| 50 | Tumblers | 2 | 3 | 3 | 2 | 2 | 2,4 | 2 (el recto, 3) | #13; el cono, T4 | v2.3 / fuera |
| 51 | Rompecabezas y props en madera/chipboard | 2 | 2 | 2 | 2 | 3 | 2,2 | 1,5 | #16 + cuchilla para madera | Fuera hasta verificar |
| 52 | Tarjetas (shaker, vitral, revelación, Spotify) | 2 | 2 | 2 | 2 | 2 | 2 | 2 | Ninguna: son productos de varias piezas, que el modelo no tiene | Fuera |
| 53 | Foil (marcapáginas, tags) | 2 | 2 | 2 | 2 | 2 | 2 | 1,5 | #15 | v2.4, si se verifica |
| 54 | Grabado (destapador, placas) | 2 | 2 | 1 | 2 | 2 | 1,8 | 1,5 | #15 | v2.4, si se verifica |

## Entregas

### Paso 0 · Kit de prueba en la Maker 5 (antes de escribir código)

Se preparan a mano, con las herramientas de hoy, y se suben a Design Space:

1. Un PNG de stickers de 171×235 mm con bordes de 1,5 mm y un sticker con un agujero interior.
2. Dos PNG negros sobre transparente con el mismo recuadro de pelado.
3. Un SVG con un path abierto con `stroke`.
4. Un cuadrado de 50 mm.

Con eso se responde: el área real de Print Then Cut, la medida con que se importa un PNG, si Print Then Cut corta los agujeros interiores, si el trazado de un PNG por color sirve para vinil, si los paths abiertos se respetan en «Dibujar» y qué herramientas acepta la Maker 5. **El orden de v2.1 y v2.2 depende de este resultado.**

### v2.0 · Imprimir y cortar cualquier forma (modo A)

- **Funciones:** #1 borde y PNG con alfa · #4 hoja mixta para Print Then Cut · #5 familia redonda y cuadrada a cualquier medida, con plantillas escaladas · #3 lote de una variable · T1 revisión mínima · T3 `--product` como red de seguridad · #6, primera tanda (plantillas rectangulares sobre el lienzo cuadrado, bautizo, quinceaños y comunión, `{año}`) · #10 foto en letras al cierre.
- **Generadores:** un diseño a su familia redonda, lista o rango a lote, pack por ocasión simple, variantes de paleta, matriz Cusco y palabra a banderín impreso.
- **Quedan fáciles (4 o más):** Stickers sueltos y en pack, Cake / cupcake toppers impresos, Tags de regalo y de nombre (sin ojal), Recuerdo turístico Cusco (imán y sticker), Productos para fechas peruanas (impresos), Calcomanía de carro impresa, Recuerdos de bautizo, baby shower y quinceaños (con el contenido nuevo), además del Badge reel y los Imanes, que ya salían. En 3,5: Etiquetas, Marcapáginas sin borla, Props chicos, Banderines impresos, Adviento sin perforación, Foto dentro de letras y Llaveros impresos redondos.
- **Criterio de «listo»:**
  - Las 132 plantillas × 2 formas se ven idénticas píxel a píxel antes y después (tools/render-templates.ts) y tests/templates.test.ts pasa.
  - Un diseño viejo en IndexedDB y un enlace con `shape: square|round` abren igual que antes.
  - Un pack de 12 stickers de 3 medidas sale en un solo PNG y la Maker 5 lo corta a la primera.
  - Un lote de 24 nombres no deja ningún texto fuera de la zona segura y marca los que no caben.
  - Las 4 reglas de T1 tienen tests con node:test.

### v2.1 · Vinil y HTV por color (modos B y C)

Va antes que el w×h si el paso 0 confirma que Design Space traza bien un PNG por color y si hay vinil y plancha. Si no, se intercambia con la v2.2 y el vinil espera al trazador (#11).

- **Funciones:** #2 vinil por color, con el chequeo «vinilable», fondo como superficie, capas de abajo dilatadas 1 mm, recuadro de pelado común, eco y contorno desfasado · #3 lote acomodado en tapete de 12×12 o 12×24 · #9 foto a 1–3 tintas y silueta · T1 con grosor mínimo e islas · fuentes esténcil OFL (versión mínima de #12).
- **Quedan fáciles:** Calcomanía de carro de vinil, Vasos de damas de honor en pack, Koozies, Bodies de bebé, Repasadores y delantales (4). Tazas, copas y pouches, Polos con HTV, Window clings, Cojines y medias, Polos de promoción, Fechas peruanas en vinil (3,5). Colgador, Plato, Adornos, Gorras, Tote, Silueta desde foto y Tabla de receta (3).
- **Criterio de «listo»:**
  - El botón «Feliz Día Mamá» sale en N PNG, uno por rollo con su nombre Cricut, sin dos hex para el mismo rollo.
  - Design Space los traza y se apilan alineados por el recuadro de pelado.
  - Un HTV de prueba sale bien planchado siguiendo la receta, con el espejo solo en Design Space.
  - 6 nombres caben en un tapete de 12×12.
  - Las plantillas no vinilables aparecen marcadas y no se ofrecen en modo vinil.

### v2.2 · Formas de verdad y colecciones

- **Funciones:** #8 catálogo w×h con contornos, agujeros, doblez y perforación (sin marcos cuando w≠h) · #6 migración de las plantillas rectangulares a w×h · lote con varias columnas y texto en arco · #7 colecciones con roles de color y calendario de ocasiones · T2 mockups planos · selector de producto completo y Mesa de producción.
- **Quedan fáciles:** Etiquetas y Marcapáginas (4), Tabs, Adviento con perforación (si se verificó), Kit de fiesta, Páginas para colorear con ranuras, Tags con ojal, Placa de canción y Letreros impresos.
- **Criterio de «listo»:**
  - Un marcapáginas de 50×180 mm se edita con sus guías y su zona segura.
  - Los botones siguen idénticos píxel a píxel.
  - Un agujero interior se corta en Print Then Cut.
  - Un pack de 8 piezas cambia de paleta y el mismo rol cae en el mismo color en todas.

### v2.3 · Envolturas y patrón

- **Funciones:** #13 envoltura cilíndrica (lata de 16 oz, taza con asa) y patrón desde un asset o una foto recortada · mockup cilíndrico · espejo y tono propio para sublimación, solo si hay equipo.
- **Quedan fáciles (2,5–3):** Vasos tipo lata con patrón, Tazas con envoltura, Mascota en patrón, Tumbler recto y, si hay equipo, Sublimación.
- **Criterio de «listo»:** con la lata medida, el patrón repite un número entero de veces y la unión no se nota en una prueba física. Los motivos de menos de 3 mm se frenan en modo vinil.

### v2.4 · Trazador y modos físicos (condicional)

- **Funciones:** #11 trazador a SVG · #12 puentes de esténcil · #14 capas físicas · #15 una línea, solo si el paso 0 la valida · #16 rompecabezas y espiral.
- **Quedan:** Esténcil, Papel 3D, Fieltro, Letra a mano en una línea, Rompecabezas y Espiral, en 2–2,5. Pluma, Foil y Grabado solo si la Maker 5 los acepta.
- **Criterio de «listo»:** el SVG baja de N nodos (N a fijar con Design Space), no queda ninguna pieza de menos de 0,5 mm en vinil y ninguna isla de esténcil queda sin puente.

**Fuera de alcance:** Tarjetas de varias piezas, la costura de polerones, la cartuchera y el joyero de cuero, el tumbler cónico, la cuchilla para madera (hasta verificarla), la segmentación con ML y enderezar la hoja de la letra a mano.

## Lo que cambió tras el escéptico

- **Primero el borde raster, después el catálogo.** La función que más destraba por su costo es el fondo transparente con borde de N mm y PNG con alfa (#1): no toca `SHAPES`. El catálogo se parte en dos: medidas libres dentro de redondo y cuadrado (#5, v2.0) y w×h (#8, v2.2).
- **No se construye un motor vectorial nativo.** Se descartan el contexto que graba, Clipper y opentype para todo. Hay un solo camino para vinil: render raster, tintas por paleta y máscaras. Primero sale un PNG por color para que lo trace Design Space, y el trazador propio (#11) se escribe solo si eso no alcanza. Así la XL baja a M.
- **No hace falta trabajar a 600 dpi ni por mosaicos.** Con 300 dpi, una pieza de 300 mm son unos 12,5 Mpx, por debajo del límite de iOS (unos 16,7 Mpx).
- **El espejo tiene un solo responsable:** Design Space, con aviso en la receta. qillqa solo espeja lo que imprime ella (sublimación).
- **El lote es M y no S,** porque el editor no tiene autoajuste: `fitText` solo vive en workbench.ts.
- **Faltaba el fondo «ninguno».** `Background.kind` no lo admite y es requisito del sticker troquelado.
- **«Todo lo que diseñas hoy se vuelve cortable» es falso.** Lo es para tipográficas e íconos teñibles. 66 de 132 plantillas tienen motivo de fondo y 44 tienen marco, así que se agrega el sello «vinilable».
- **No hay motor de recetas para rectángulos.** Se escriben a mano de 6 a 8 plantillas.
- **El cono, la sublimación sin equipo, las capas 3D, el esténcil con puentes, el modo G, los mockups y las colecciones con roles** salieron de la primera entrega.
- **Las notas bajaron.** Solo el Badge reel y el Imán son 5 honestos, y ya salen hoy. El vinil y el HTV pasan a 4 recién en la v2.1. Cusco, las fechas peruanas y la calcomanía impresa bajan a 4. Etiquetas, Recuerdos (sin contenido) y Silueta bajan a 3 o 3,5.
- **Se agregó el paso 0** (kit de prueba en la Maker 5) antes de escribir código.
- **Las cifras de migración se corrigieron:** 28 archivos, 132 plantillas. `scaleLayer` y `geo(…, k)` ya escalan, así que escalar la familia redonda cuesta menos de lo estimado.

## Decisiones de arquitectura

1. **El producto es un dato y llega en dos pasos.**
   - Primero, `Product = {id, label, family: round|square, side, face, modes[], sheet}`, y `SHAPES` se genera desde ahí: `square` = botón cuadrado, `round` = botón circular. `Design.shape` sigue siendo la familia y se agrega `Design.product`.
   - Después, `w`, `h`, `outline`, `holes`, `score` y `perforate`. En ese paso, `side` pasa a w×h en `paint`, `paintBackground`, `drawPattern`, `paintGuides`, stage.ts y el inspector.
   - Todo producto nuevo es una entrada de datos más plantillas, nunca código propio.
2. **Los botones no se tocan.** `square` y `round` son las dos primeras entradas del catálogo. `upgrade()` (model.ts) y `share.ts`, con una SHARE_VERSION nueva, traducen los valores viejos. Cada paso se valida con el snapshot de píxeles de las 132 plantillas y con tests/templates.test.ts. La hoja calibrada con `nudge` sigue siendo la salida de los botones.
3. **En modo A, la línea de corte es el alfa del PNG.** Design Space pone las marcas de registro y corta. `cutSvg` queda para la hoja calibrada de botones y, más adelante, para los SVG del trazador.
4. **Una sola canalización de máscaras.** `paint()`, luego la máscara (alfa o tinta), luego las operaciones: dilatar con transformada de distancia (reemplaza al `grow()` cuadrado), abrir y cerrar, quitar motas. De ahí salen el borde del sticker, el vinil por color, el eco, el contorno desfasado y los avisos de grosor. El weld sale solo.
5. **Las salidas se eligen por modo** y entran en un zip con una receta por archivo: hoja calibrada (botones), PNG para Print Then Cut, PNG por rollo (vinil y HTV, espejo en Design Space), PNG o PDF en espejo (sublimación) y, después, SVG del trazador.
6. **El lote no crea diseños.** Un solo modelo de campos (`TextLayer.bind` y `Design.batch`), donde cada fila es un Stamp virtual.
7. **Plantillas:** `make(shape)` pasa a `make(dims)`, más un adaptador con `scaleLayer` para la familia redonda, `fits[]` calculado con T3 y un piso de trazo por modo. Los rectángulos llevan contenido propio.
8. **El inspector se esconde, no crece.** El modo del producto oculta campos con `when` en `SCHEMA`, como la sombra difusa, la opacidad y los degradados en vinil. Los efectos nuevos entran como opciones dentro de los grupos que ya existen.
9. **Licencias y marcas:** nada GPL ni AGPL (ni potrace ni @imgly/background-removal) y nada de marcas en los assets ni en los mockups.

## Preguntas abiertas para el equipo

1. **Resultados del paso 0:**
   - el área real de Print Then Cut en la Maker 5 (supuesto: 171×235 mm);
   - la medida con que Design Space importa un PNG;
   - si corta los agujeros interiores;
   - si traza bien un PNG por color;
   - si respeta los paths abiertos.
2. **Material y equipo:** ¿qué hay además de la Maker 5? Plancha o EasyPress, colores de vinil adhesivo y HTV, lámina imantada imprimible e impresora o tinta de sublimación. Esto decide el orden entre v2.1 y v2.2, y si la v2.3 se hace.
3. **Herramientas Maker:** ¿cuáles trae o acepta la Maker 5 (pluma, grabado, foil, perforación, rueda, cuchilla para madera)? Sin esa respuesta, #15 y el modo G no se construyen.
4. **Badge reel:** ¿qué medida tiene la cara del yoyo que se consigue? ¿Sirve el troquel de 58 mm o hace falta uno de 32 o 38 mm?
5. **Contenido:** ¿quién escribe las ~10 plantillas de bautizo, quinceaños y primera comunión, y las 6 a 8 rectangulares? Son la condición de «listo» de la v2.0.
6. **Licencias:** ¿se confirmó en public/botones/assets/LICENSES el uso comercial de Fluent Emoji, Noto, Tabler, Phosphor y Open Doodles?
7. **Celular:** ¿se va a producir desde el celular? Si es así, el límite de canvas de iOS fija los dpi máximos por producto.
8. **Laminado:** los stickers y calcomanías para turistas o para el carro se laminan después de cortar, porque el sensor de Print Then Cut falla con lámina brillante u holográfica. ¿Es aceptable en el taller?
9. **Una sola app:** ¿se mantiene una sola app con selector de producto, que es lo que propone este documento, o algún producto merece un editor aparte (por ejemplo, las envolturas)?
10. **Vinil multicolor grande:** para el colgador y el plato de más de 12×12, ¿se aceptan mosaicos con marcas de unión o se limita la medida al tapete de 12×24?
