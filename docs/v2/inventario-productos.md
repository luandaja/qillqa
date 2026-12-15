# v2 · Inventario de productos más allá de botones

Borrador para decidir qué hacer en v2: llevar el motor del diseñador de botones a otros productos y sacarle más provecho a la Cricut Maker 5.

## De dónde sale

Tres videos, vistos con la transcripción completa y cuadro a cuadro (un cuadro cada 2,5–4 s, en hojas de contacto). Los videos se descargaron, se analizaron y se borraron.

| | Video | Duración | Ideas |
|---|---|---|---|
| **V1** | Makers Gonna Learn · [20 Cricut Projects GUARANTEED to Make You Money!](https://www.youtube.com/watch?v=QxkrVYK5JsU) | 21:29 | 20, con precios de Etsy |
| **V2** | Kayla's Cricut Creations · [¿Qué puedes hacer con la Cricut? Parte 1](https://www.youtube.com/watch?v=Am2s7nQAUls) | 19:41 | ~55 |
| **V3** | Kayla's Cricut Creations · [Parte 2](https://www.youtube.com/watch?v=KTVJcfTkf1c) | 19:02 | ~55 |

Los precios son de Etsy en EE. UU. (USD): sirven para comparar productos entre sí, no como precio local. Los tiempos `mm:ss` apuntan al momento del video donde aparece cada idea.

## La idea central

Hoy el motor hace una sola cosa, y muy bien: **diseñar sobre una cara de medida fija → imprimir en A4 → cortar el contorno** (`SHAPES` en `src/lib/botones/config.ts`: cuadrado 60/50 mm y círculo 69/58 mm).

Casi todo lo que aparece en los videos cabe en una de **7 formas de producir**. Para la v2 el producto pasa a ser un dato: *contorno + medida en mm + zona segura + forma de producir + salida + mockup*. Así el editor, las plantillas, las paletas, las fotos y los marcos sirven para todos los productos.

| Modo | Qué es | Qué le falta al motor | Encaje |
|---|---|---|---|
| **A. Imprimir y cortar** | Se imprime a color y la Cricut corta el contorno (Print Then Cut). | Solo formas y medidas nuevas, y hojas con piezas mezcladas. | ✅ casi listo |
| **B. Vinil adhesivo** | Se corta un color por capa; nada se imprime. | Salida vectorial por color, sin fotos ni degradados (o fotos trazadas a 1–2 colores). | 🔴 motor nuevo |
| **C. Vinil textil (HTV)** | Como B, en espejo, y se plancha. | B + espejo + medidas de prenda. | 🔴 (sale de B) |
| **D. Sublimación / tinta infusible** | Se imprime en espejo a todo color y se transfiere con calor. | Plantillas de envoltura (taza, tumbler) + espejo. Necesita impresora y prensa. | 🟡 |
| **E. Papel en capas / 3D** | Cada color es una pieza de cartulina; se arma con foam. | Separar en capas con desfase (offset) y numerarlas. | 🟡 |
| **F. Esténcil** | Se corta una máscara y se pinta o se graba con químico. | B + puentes en letras cerradas (o, a, e). | 🟡 (sale de B) |
| **G. Herramientas Maker** | Pluma, grabado, foil, perforación, cuchilla para madera/chipboard, rueda para tela. | Trazo de una línea (fuentes de un solo trazo) y salida por herramienta. | 🔴 |

> Verificar qué herramientas de la serie Maker trae o acepta la Maker 5 antes de priorizar el modo G.

## Inventario

Encaje con el motor: ✅ sale casi como está · 🟡 ajuste chico (forma o medida nueva, espejo, lote) · 🔴 necesita un modo nuevo.

### A · Imprimir y cortar (lo que el motor ya hace)

| Producto | Visto en | Cómo se ve | Encaje |
|---|---|---|---|
| **Stickers sueltos y en pack** | V1 14:27 · V2 2:47, 10:31 · V3 13:00 | Packs con la misma estética («Be good», frases positivas, temática lectora); brillantes, mate, holográficos o con laminado encima. Lo que vende es el pack (~$20), no el sticker suelto. | 🟡 falta el contorno troquelado alrededor del diseño |
| **Etiquetas en set** | V1 12:49 · V2 4:41 · V3 5:34, 11:36 | «HAND SOAP» minimalista, frascos de despensa y especias, juegos de mesa, cajas de navidad, loncheras, remitente para sobres. Sets de 15–20 (~$1 c/u). | 🟡 rectángulo/óvalo + texto en lote |
| **Badge reel (porta-carné retráctil)** | V1 18:10 | Una cara redonda sobre un yoyo de carné; para enfermeras y profes. $15–20. | ✅ **es un botón** |
| **Imanes de refri** | V2 10:09 | Abecedario de colores, recuerdo de boda, tarjeta navideña con foto familiar como imán. | ✅ misma cara, otro soporte |
| **Cake / cupcake toppers impresos** | V1 11:45 · V2 11:36 | Número + nombre, temático de la fiesta, con palito. $15–25. | 🟡 contorno libre |
| **Tags de regalo y de nombre** | V2 12:30 · V3 0:35, 1:21 | Tags impresos con «para/de» escrito con pluma; formas de lazo, galleta de jengibre o conejo con nombre; tags de madera para medias navideñas. | 🟡 formas nuevas + lote |
| **Kit de fiesta / recuerdos** | V1 10:02 · V2 11:43, 11:51 | Tarjetitas para mentas (packs de 70–100), etiquetas de botella de agua, bolsas de snack personalizadas («Quinn's 6th Birthday»). | 🟡 plantillas de envoltura |
| **Marcapáginas** | V2 9:06 | Impresos, magnéticos (se doblan sobre la página), con borla. | 🟡 rectángulo largo |
| **Calcomanía de carro impresa** | V1 13:53 | Insignia redonda «Hit the trail» con paisaje. $5–15, se envía fácil. | ✅ círculo + texto en arco |
| **Llaveros** | V1 17:13 · V2 16:52 · V3 12:18 | Acrílico redondo con borla, plástico encogible (*shrink*), cuero sintético. | 🟡 |
| **Tarjetas** | V3 2:44–5:14 | *Shaker* con confeti, «vitral» de capas impresas, revelación de género que se despega, tarjeta con código de Spotify, acuarela con plumas. | 🟡 a 🔴 |
| **Tabs para Biblia / planner** | V2 14:22 | Pestañas impresas por libro o por mes. | 🟡 |
| **Calendario de adviento** | V2 14:29 | 24 tarjetas con versículos o actividades, con línea de perforación. | 🟡 |
| **Páginas para colorear** | V3 11:47, 12:13 | Tarjeta troquelada con ranuras para crayones («Gobble til you wobble»): recuerdo de fiesta. Individual de mesa gigante. | 🟡 usa las ilustraciones de línea |
| **Props para fotos** | V3 14:44 | Bigotes, lentes «2020», copa: de cartulina gruesa o chipboard, con palito. | 🟡 |
| **Rompecabezas con foto** | V2 19:09 | Corazón de madera fina con foto, cortado con cuchilla de madera. | 🟡 foto + plantilla de piezas |

### B · Vinil adhesivo (por color, sin imprimir)

| Producto | Visto en | Cómo se ve | Encaje |
|---|---|---|---|
| **Vasos tipo lata de vidrio** | V2 0:38 | Envolturas completas con **patrón repetido** (mariposas, tréboles, frutas); vinil que cambia de color con el frío. | 🔴 envoltura + patrón |
| **Tazas, tazas enlozadas, copas** | V2 1:11–2:28 | «You got this», «Baby it's cold outside» con copos, copas «Here for the boos», copas de champán con nombre (damas de honor), *pouches* para bebidas. | 🔴 |
| **Vasos de damas de honor / padrinos** | V1 8:53 | Vaso *skinny* con el nombre en vertical. Nunca se vende uno: van en packs de 3–6. | 🔴 + lote de nombres |
| **Tumblers** | V1 16:18 · V3 7:13 | Floral, epoxy con glitter; «Good vibes» quitando la pintura con decapante. $20–55. | 🔴 envoltura cónica |
| **Calcomanía de carro de vinil** | V1 13:53 · V3 5:14 | «Probably late for something»: texto de un color. | 🔴 (el caso más simple de B) |
| **Colgador de puerta redondo** | V1 19:33 · V2 17:17 | «Mrs Johnson» con texto en arco alrededor (Believer · Motivator · Innovator · Educator); «hello SUMMER» con paletas de helado. $50–60, costo <$15. | 🔴 pero el diseño es un **botón gigante** |
| **Letreros (madera, acrílico, marco)** | V1 6:42 · V2 17:08 · V3 10:31 | Acrílico con datos del recién nacido (foto, fecha, peso, talla) y letreros para bodas (cientos de dólares); letreros de porche por temporada; «He restores my soul». | 🔴 |
| **Plato «Treats for Santa»** | V3 17:30 | Plato redondo: texto en arco + 3 círculos (leche, zanahoria, galletas). | 🔴 diseño de botón |
| **Adornos navideños** | V1 18:46 · V2 12:30–14:06 | Bolas blancas con «Peace/Noel», rodajas de madera, acrílico pintado por detrás «1st Christmas», bola con glitter y nombre; en caja con ventana (venta adicional: envolverlo). | 🔴 |
| **Tabla de picar / tabla de receta** | V1 5:06, 6:08 | Monograma partido «M · Martinez»; receta escrita a mano por la abuela. $35–45. | 🔴 + letra a mano → SVG |
| **Letra a mano → SVG** | V3 2:06 | Una nota del abuelo o «Love, Mom & Dad» se fotografía, se traza y se corta. | 🔴 trazar foto |
| **Window clings, globos, lentes, calabazas, frascos** | V2 11:06 · V3 1:43, 12:59, 15:04, 15:49 | Mariposa y abeja en la ventana, nombre en un globo metálico, «Love is sweet» en un frasco de dulces. | 🔴 |

### C · Vinil textil (HTV)

| Producto | Visto en | Cómo se ve | Encaje |
|---|---|---|---|
| **Polos** | V1 1:39 · V2 6:02–9:06 | «MAMA» con relleno de leopardo + nombres de los hijos; un color, capas, **contorno desfasado** («Hello Pumpkin»), **texto en eco** («Homebody», «Summer» ×3), glitter, puff, insignia redonda «Sweet land of liberty». $25–35 (a $10–12 no hay ganancia). | 🔴 |
| **Bodies de bebé** | V1 3:02 | «HOMEGROWN» + zanahorias; cada hito del primer año. $10–15, poco material. | 🔴 |
| **Polerones** | V2 8:50 | Lazos con aberturas a los costados (viral). | 🔴 |
| **Repasadores y delantales** | V1 4:00 · V2 18:43 | Apellido + «est. 2002» (regalo de casa nueva); «Dad's Barbeque»; delantales navideños con nombre. | 🔴 |
| **Gorras y sombreros** | V3 9:48 | «mama» en gorra denim, sombrero de paja «Summer vibes» (despedida de soltera). | 🔴 |
| **Bolsas y accesorios** | V3 8:25–9:43, 12:39, 13:42 | Tote de playa o de biblioteca, joyero «MOM», cartuchera de cuero sintético, bolsa de vino de yute, cojín del ratón Pérez con nombre, llavero de muñeca. | 🔴 |
| **Banderines de fieltro / yute** | V1 7:59 · V2 12:06, 15:03 | «Be mine», «HAPPY» con conejos de cuadrillé, «ONE» para la silla de comer, corazones «LOVE/XOXO»; decoración de cuarto de bebé «be a nice kid». | 🔴 |
| **Koozies y porta-hielitos** | V2 3:49 | Con el nombre de cada niño. | 🔴 |
| **Cojines, medias navideñas, mantas, medias** | V3 15:29, 17:10, 17:51 | «North Pole Express», nombre en la media navideña, «If you can read this». | 🔴 |

### D · Sublimación / tinta infusible

Necesita impresora de sublimación (o tinta infusible) y prensa. Tazas (V2 3:16), polos *tie-dye* (V2 8:43), marcapáginas florales (V2 9:54), tabla de vidrio con textura de madera (V1 6:08), **medias con la cara del perro en patrón** (V1 15:39), mantas (V3 18:12), polerón degradado «Forever chasing sunsets» (V2 8:17).
**Encaje 🟡:** es nuestra salida a color, en espejo y con plantilla de envoltura.

### E · Papel en capas / 3D

Cake topper arcoíris «25» con hojas (V1 11:45) · banderín «Happy Birthday» en capas con conchas (V1 10:38) · tarjeta *shaker* (V3 2:47) · flores de papel (V3 5:55) · mandala 3D enmarcado (V3 12:59) · porta-dulces de corazón y de pollito (V3 7:40) · centro de mesa «This little princess is one today» (V3 8:22).
**Encaje 🟡:** el diseño ya viene en capas; falta separarlas por color, agregar el desfase y numerar el armado.

### F · Esténcil

Letreros de madera pintados (V3 10:31) · tapete de entrada «Happy fall y'all» (V2 17:26) · banderín de yute «AUTUMN» (V2 16:01) · tabla «Fourth of July» · vidrio grabado con crema «Best dad by par» (V3 6:36) · pizarra del primer día de clases (V3 11:00) · canasta de Pascua.
**Encaje 🟡:** sale del modo B con puentes en las letras.

### G · Herramientas Maker

- **Grabado:** destapador «Happy Father's Day», placa de perro con nombre (V2 17:48).
- **Foil:** marcapáginas y tags dorados (V2 16:26).
- **Pluma:** «para/de», direcciones en sobres, nota del primer día de clases (V2 5:30 · V3 0:40, 11:14).
- **Perforación:** calendario de adviento, tarjeta de revelación (V2 14:29 · V3 3:07).
- **Cuchilla para madera / chipboard:** rompecabezas, props (V2 19:09 · V3 14:44).
- **Fieltro (rueda giratoria):** tablero de cuentos para niños (V3 14:24).
- **Otros:** sellos de foam (V3 15:41), aretes de cuero sintético (V3 13:42), calendario grande de acrílico (V3 6:15).

### Fotos convertidas (encajan con «Fotos» del editor)

| Idea | Visto en | Qué hay hoy | Qué falta |
|---|---|---|---|
| **Foto dentro de letras** («DAD» enmarcado) | V2 18:22 | Figuras rellenas con foto | Rellenar **texto** con foto |
| **Silueta de perfil** en vinil negro | V3 14:03 | Quitar fondo + estilo esténcil | Exportar como contorno sólido |
| **Foto en espiral** (estilo «Spiral Betty») | V3 13:21 | Estilos semitono y póster | Estilo «espiral de líneas» cortable en vinil |
| **Placa de canción** (foto + código de Spotify + barra de reproducción) | V3 4:52 | Huecos de foto en plantillas | Plantilla nueva |
| **Mascota en patrón** (medias) | V1 15:39 | Quitar fondo + tejidos | Patrón con la foto recortada |

## Lo que más encaja con lo que ya tenemos

1. **La insignia redonda está en todos lados:** colgador de puerta «Mrs Johnson», plato «Treats for Santa», vaso «Teacher fuel», polo «Sweet land of liberty», calcomanía «Hit the trail», canasta «Happy 4th of July». Es exactamente el botón circular (cara + texto en arco + marco), cambiando la escala y la salida.
2. **El badge reel y el imán son botones** sobre otro soporte: salen sin tocar el motor.
3. **Los tejidos** (20 motivos) son las envolturas de patrón repetido de los vasos y tumblers.
4. **Paletas + colores Cricut:** ya tenemos los nombres reales de los colores Cricut; en modo vinil la paleta pasaría a ser *qué rollos de vinil usar*.
5. **Los estilos de foto** esténcil, póster y semitono son el puente entre foto y vinil de 1–2 colores; **quitar fondo** da la silueta.
6. **Las ilustraciones de línea recoloreables** sirven tal cual para páginas para colorear y para el trazo de la pluma o el grabado.
7. **Las plantillas por ocasión** (Navidad, Día de la Madre, Fiestas Patrias, graduación…) cubren el mismo calendario que mueve estos productos.

## Ideas para el mercado local (mías, no salen de los videos)

- **Recuerdo turístico en Cusco:** imanes, stickers y llaveros con los dibujos andinos que ya están (alpaca, llama, cuy, Machu Picchu, chakana, torito de Pucará, nevado).
- **Recuerdos de bautizo, baby shower, primera comunión y quinceaños:** tarjetitas, tags y etiquetas en lote; es el «wedding favors» de V1 adaptado.
- **Polos y botones de promoción / graduación:** se venden en volumen a un solo cliente (como los vasos de damas de honor).
- **Fiestas Patrias, Día del Cusco / Inti Raymi, chocolatada, Canción Criolla:** ya tenemos marcos (escarapela, wiphala, tocapu) y dibujos (chocolatada, panetón, marinera).

## Capacidades nuevas del motor (en orden de cuánto destraban)

1. **Catálogo de productos:** pasar de `SHAPES` (2 formas) a `PRODUCTS` (contorno, mm, zona segura, sangrado, modos que admite, mockup). Destraba todo el modo A.
2. **Contornos libres:** rectángulo, óvalo, troquelado con desfase alrededor del diseño, formas (lazo, conejo, galleta).
3. **Hoja mixta:** piezas de distintas formas y medidas en una misma hoja, respetando el área máxima de Print Then Cut de Design Space.
4. **Lote de nombres:** una lista de nombres genera N piezas (damas de honor, tags, etiquetas, recuerdos).
5. **Salida de vinil por color:** cada color a una capa SVG sólida, texto unido (*weld*), recuadro de pelado (*weed box*), aviso de trazos muy finos, espejo para HTV. Destraba B, C y F.
6. **Plantillas de envoltura:** taza (con hueco del asa), lata de vidrio de 16 oz, tumbler cónico (arco deformado).
7. **Mockups** (polo, vaso, taza, colgador) para mostrar y vender por WhatsApp o Instagram antes de producir.
8. **Texto con eco, contorno desfasado y relleno de foto** («Homebody», «Hello Pumpkin», «DAD»).
9. **Capas físicas:** separar por color con desfase y numeración para el armado 3D (modo E).
10. **Trazo de una línea** para pluma, grabado y foil (modo G).

## Propuesta de fases para evaluar

| Fase | Qué productos | Qué capacidades | Por qué primero |
|---|---|---|---|
| **v2.0 · Imprimir y cortar con otras formas** | Stickers y packs, etiquetas, tags, toppers, imanes, badge reels, llaveros, recuerdos | 1–4 | Reusa ~90% del motor; material barato; envío fácil |
| **v2.1 · Modo vinil** | Calcomanías de carro, polos y bodies (HTV), vasos y tazas, colgador de puerta redondo | 5–8 | El mercado más grande de los videos; los diseños redondos ya existen |
| **v2.2 · Materiales y herramientas Maker** | Papel en capas, esténcil, grabado, pluma, foil, rompecabezas, fieltro | 9–10 | Aprovecha lo que solo hace la Maker |
| **Aparte** | Sublimación (tazas, mantas, medias con foto) | 6 + espejo | Solo si hay impresora y prensa |

**Para elegir dentro de cada fase:** cuánto del motor se reusa, costo del material, minutos por pieza, precio y margen local, temporada (qué fecha viene) y si se puede enviar.

## Preguntas abiertas

- ¿Qué hay además de la Maker 5? EasyPress o plancha, prensa de tazas, impresora de sublimación, láminas de imán, vinil adhesivo y textil (¿qué colores?).
- ¿Dónde se vende? Feria o tienda en Cusco, Instagram/WhatsApp, turistas, pedidos para eventos.
- ¿El motor sigue siendo una sola app («qillqa») con un selector de producto, o un editor por producto que comparte el núcleo?

## Ojo con las marcas

En los videos aparecen Barbie, Starbucks, Frozen, Rapunzel (Disney) y Hallmark. No las usamos en plantillas ni en assets: las ideas valen igual con diseños propios.
