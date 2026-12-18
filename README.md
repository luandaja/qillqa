# qillqa

*qillqa*, en quechua: escritura, dibujo, diseño.

Para no perder mis diseños de corte (Cricut Maker 5). **https://qillqa.luandaja.dev/**

En cada diseño:

- **Mover** piezas arrastrándolas (con imán a bordes y centros; `Alt` lo apaga) o con las flechas.
- **Ocultar** piezas: no salen en la descarga.
- **Editar textos**: se achican si ya no caben.
- **Colores**: presets, colores Cricut (nombres reales, tonos aproximados), color libre, cuentagotas.
- **Fotos**: una del material (lo que queda después de cortar) y otra del fondo (lo que se ve). Solo en tu navegador.
- **Deshacer y rehacer**: ⌘Z / Ctrl+Z y ⇧⌘Z / Ctrl+Y (también deshace «Restaurar original»).
- **Descargar** para Cricut o para Affinity.

## Botones

**https://qillqa.luandaja.dev/botones/** · diseñador para la botonera: circulares de 58, 37 y 25 mm (corte 69, 49 y 35), cuadrados de 50 (corte 60) y corazón de 57 × 52 (corte a 6,5 mm parejos alrededor de la cara, unos 70 × 65; el molde no publica la medida, así que se ajusta en Imprimir tras una prueba). La forma y la medida se eligen arriba, en un menú con las cinco dibujadas a escala; al cambiar, el diseño se ajusta a la medida nueva (con «Deshacer»). El corazón no lleva marco.

Editor tipo Canva/Affinity: paneles a la izquierda, lienzo con zoom en el centro, inspector a la derecha.

- **Plantillas**: más de 400 de fábrica entre todos los productos, filtrables por **ocasión** (Navidad, Año Nuevo, San Valentín, vuelta a clases, Día de la Madre/Padre, Día del Cusco, Fiestas Patrias, Carnaval, Halloween, Canción Criolla, cumpleaños, graduación, bautizo, viajes, lugares del Perú, aguas termales, números y récords, comida, deportes, tu negocio…) y por **estilo**. El panel muestra las que caben en la medida elegida («84 para circular 25 mm») y, con «Ver las que no caben», el resto atenuado: al elegir una, se abre en la medida más cercana donde sí cabe. Tres clases: **adaptables** (cuadrado y 58, y en 37/25 si la letra escalada mide al menos 2,5 mm), **de una medida** y **exclusivas** («Corazón» y «Mini» para 25/37). La marca bajo cada una dice dónde funciona. Y las tuyas («Más ▾ › Guardar como plantilla»).
- **Colecciones que crecen**: en Proyectos, filtro «Colecciones» (imanes de viajes, un road trip de nueve paradas, Perú ciudad por ciudad, aguas termales, tramos de ruta, sellos, un año por foto, dorsales, abras en auto). Empiezan con una pieza; «Otro viaje», «Otra carrera»… pide los datos y agrega la siguiente con su número, otro tono y los cambios de letra ya hechos. En los viajes, al escribir un lugar con dibujo propio (27, en `plantillas/lugares/`) se eligen solos su dibujo y su dato, y cada imán puede llevar **su foto al lado**, en el mismo tono y con el cerro que sigue. En los dorsales el ritmo sale de la distancia y el tiempo. «Tus colecciones», en Proyectos, retoma las empezadas. Hasta 60 piezas. Motor en `src/lib/proyectos/serie.ts`; series en `src/lib/proyectos/colecciones/series.ts`.
- **Esquinas del cuadrado**: redondeadas, 7 mm en la cara y 7 mm en el corte por defecto; cada radio se cambia (0 = recto) en el inspector del botón › Esquinas y vale para pantalla, PDF, PNG y corte Cricut.
- **Marcos**: 26 bandas decorativas alrededor de la cara (tocapu, escalonado, wiphala, escarapela, acebo, luces, corazones, polaroid, película, laurel, neón…), con grosor, cantidad de motivos, opacidad, combinaciones de color, espacio para escribir (y su largo), filete interior y sombra hacia adentro.
- **Fuentes**: selector visual con búsqueda, categorías y recientes.
- **Elementos**: formas y 284 assets libres (Fluent Emoji, banderas Noto, iconos Tabler/Phosphor, Open Doodles) con búsqueda y filtro por ocasión; los iconos se pueden teñir. Licencias y créditos en `public/botones/assets/LICENSES/` y en «Más ▾ › Créditos».
- **Lienzo**: manijas para escalar y girar, imán a centros, bordes y zona segura (`Alt` lo apaga), zoom con ⌘ + rueda o `+` `−` `0`, espacio + arrastrar para moverse.
- **Elementos**: círculo, rombo, estrella, corazón, chakana, inti, ola, aro, franja… Las figuras y los íconos teñidos se rellenan liso, degradado, con tejido (los 20 motivos del fondo) o con una foto, y llevan «Textura» (grano de impresión). El tejido crece con la capa al escalar en grupo.
- **Texto**: 9 fuentes, borde, sombra y curva («Arco arriba» / «Arco abajo» siguen el borde).
- **Paletas**: todo el color del editor sale de la paleta del diseño (cinco colores: un oscuro, tres medios y un claro). Los campos de color, el borde de un sticker, los fondos, los marcos y los textos nuevos ofrecen esos colores y tonos que combinan con ellos; un color suelto que choca avisa y propone el mismo girado hasta que combine. Hay 40 en 9 estilos, y en «Crear o importar paleta» se arma una propia desde un color (vecinos, opuestos, tríada…) o pegando códigos hex o un enlace de Coolors: completa lo que falte, ajusta lo que no se lea y deja usar los códigos exactos. Las propias se guardan en el navegador, en «Mías». El color de una prenda, un vaso o un auto no cambia con la paleta: es el que se vende. Motor en `src/lib/botones/armonia.ts`; las de fábrica se validan con `pnpm tsx tools/check-palettes.ts`.
- **Mis diseños**: solo se guarda lo que modificas (abrir una plantilla no cuenta); casillas para elegir varios y duplicar o borrar en lote, con «Deshacer». También aparecen en la portada, a escala, para abrirlos o borrarlos (X al pasar el mouse). En escritorio las piezas del tapete se arrastran y quedan donde las sueltes (pueden encimarse); clic derecho: «Ordenar automáticamente», «Traer al frente», «Enviar al fondo». Con teclado, Alt + flechas. Todo queda en este navegador.
- **Grupos: ver piezas juntas**: arriba del lienzo, «Pieza | Grupo». El grupo pone varios diseños (y fotos de «Fotos», impresas a 5–15 cm) lado a lado, a escala real, para ver cómo quedan antes de imprimir. Cada una queda donde la sueltes; el **imán** la pega a las demás y al borde a la separación elegida (juntas, 2, 5 o 10 mm), con guías mientras se arrastra, y se apaga con un botón (o se ignora con Alt al soltar). «Acomodar» las pone en filas parejas en el orden en que se leen. Van sobre el tapete o sobre una refri, una laptop, una mochila o un **cuadro** de pines (marco de madera y tela) dibujados a su medida, de varios colores; mover una no reescala la vista. Con el teclado, Alt + flechas la mueve 1 cm (con Mayúsculas, 1 mm); tocar una la abre para editarla y «Grupo» vuelve. Las piezas entran desde «Agregar» (el mismo diseño o una copia), desde «Mis diseños» (elegir varios › «Ver juntos»), en blanco o soltando fotos; cada pieza se duplica como copia suelta o **con máster** (lo que cambies cambia en las dos, como en un proyecto). Un grupo no es un diseño: guarda qué piezas van y dónde, en este navegador, y viaja en la copia de todo; borrarlo no borra los diseños. ⌘Z deshace lo del grupo. Imprimir sigue sacando todo lo que tiene copias. Modelo en `src/lib/botones/grupos.ts` (puro, con pruebas); vista en `src/scripts/botones/grupo.ts`.
- **Compartir**: «Más ▾ › Compartir este botón…» o varios desde Mis diseños. Sale un enlace (`/botones/#c=…`) o un código de texto con el diseño comprimido (sin servidor). Quien lo abre ve las miniaturas y lo guarda en sus diseños; las fotos no viajan (quedan como hueco) y todo lo recibido se valida campo por campo. Para pegar un código: Mis diseños › Pegar código.
- **Ilustraciones recoloreables**: las ilustraciones de línea se separan en trazo, acento y cuerpo; cada parte se pinta liso, degradado, tejido o con una foto.
- **Fotos**: biblioteca local; huecos de foto en las plantillas; recorte con forma y marco, estilos (color, BN, sepia, vintage, duotono, tritono, esténcil, semitono, póster y «paleta», que pinta la foto con los colores del botón y sigue a las paletas) agrupados en «Efectos»: 17 estilos listos a un toque y «Personalizar» para modo, tintas, brillo, contraste y saturación, y **quitar fondo** (varita, borrador, recuperar). Soltar una imagen en cualquier parte del editor la sube y la deja elegida; sobre un hueco o una foto recortada la pone ahí.
- **Ruta**: un camino entre dos lugares, visto desde arriba o como subidas y bajadas, con sus km y su altura máxima en textos que se editan. Se calcula solo al tocar «Calcular ruta» (salen a internet los dos lugares y puntos del camino) y queda guardada en el diseño; «Ruta genérica» es una forma de adorno, sin internet. Usa los servicios gratuitos de Open-Meteo y OSRM, que son **solo para uso no comercial**: las direcciones están en `SERVICIOS`, en `vivos/consulta.ts`.
- **Con un agente de IA**: un chat arma un diseño leyendo [`/llms.txt`](https://qillqa.luandaja.dev/llms.txt) y lo entrega como enlace (`/botones/#d=…`); en un navegador con WebMCP edita el diseño abierto, con aviso y «Deshacer» (se apaga en «Más»); en este repo, `pnpm agente` o el servidor MCP `pnpm agente:mcp`. Riesgos y cómo sumar operaciones: [docs/v2/agentes.md](docs/v2/agentes.md).
- **QR**: dice un texto o un enlace, o sigue a otro texto del diseño (`{nombre}`). Avisa si queda muy chico o con poco contraste. No usa internet.
- **Letra que se dibuja sola**: en algunas plantillas la palabra va bordada en punto cruz, tejida o de hilo, y se escribe como cualquier texto (en «Textos» o con doble clic). Una larga se achica o toma más sitio; si falta una letra, avisa. Los estilos están en `vivos/letras/` y una plantilla los usa con `letra(…)`: uno nuevo es un archivo que cumpla `Estilo` y una línea en `ESTILOS`.
- **Huecos para foto**: mientras no hay foto se ve una de muestra, fuera de foco y casi gris, con la marca «tu foto aquí». Es solo de pantalla: en la hoja, el PDF y el PNG el hueco sale gris y con la marca, para notar que falta la foto. Una plantilla elige la suya con `muestra: 'pareja@500,380,560,350'` (nombre y, en milésimas de la foto, centro y tamaño de la marca); las imágenes se hacen con `npx tsx tools/muestras.ts`.
- **Capas**: orden, ocultar, bloquear. Atajos: `[` `]`, ⌘D, Supr, ⌘Z; la tecla `?` (o Más › Atajos de teclado) muestra todos.
- **Menús**: riel con Plantillas · Texto · Fotos · Elementos | Fondo y marco · Paletas | Capas. Arriba: «Nuevo», «Mis diseños», «Compartir» e «Imprimir» (o «Cortar» en un producto). Al elegir un fondo o un marco, el inspector abre y muestra ese grupo. En el teléfono el lienzo queda fijo arriba mientras bajas a los controles. En pantallas de 900 px o menos se ve un panel o los ajustes, no los dos: «Ajustes» queda fijo al inicio de las pestañas.
- **Varias capas y grupos**: Mayús/⌘ + clic (en el lienzo o en Capas) o Mayús + arrastrar en vacío elige varias; se mueven, escalan y giran juntas (tamaños, bordes, sombras y recorte de foto incluidos). ⌘G agrupa y ⇧⌘G desagrupa: un toque elige el grupo entero; para editar una sola capa, elígela en Capas.
- **Guías**: dos botones arriba, cada uno por su lado: línea de doblez (borde de lo que se ve; encendida por defecto) y zona segura (apagada). Las dos se dibujan en trazos claros y de color alternados para verse sobre cualquier fondo.
- **Imprimir**: copias por botón, vista de cada hoja, PDF A4 a 300 dpi (JPEG a calidad 1, sin submuestreo de color), casillas para imprimir la línea de doblez y la zona segura (esta queda en la cara: solo para pruebas), SVG de corte para Cricut, PNG del botón y **PNG para Cricut**: todas las copias en imágenes de fondo transparente que caben en «Imprimir y cortar» de Design Space (6,75 × 9,25 in; Design Space no acepta PDF). Se sube como imagen de Imprimir y cortar, se le pone el ancho que dice el nombre del archivo y Cricut corta el contorno de cada botón; si son varias, llegan en un .zip.

Ruta, QR y letra son «datos vivos» (`src/lib/botones/vivos/`): una forma común que además guarda de dónde sale su dibujo. Otro tipo es un archivo que cumpla `Tipo` y una línea en `TIPOS`; una plantilla los usa con `ruta(…)` y `qr(…)` de `templates/kit.ts`.

Código: `src/scripts/botones/` (un módulo por parte; el inspector sale de un esquema por tipo de capa, así un tipo nuevo es su esquema y su `paint`). Medidas en `src/lib/botones/config.ts`. Plantillas: **una por archivo** en `src/lib/botones/templates/<carpeta>/<id>.ts` (los `_comun.ts` son ayudantes de la carpeta; `kit.ts` trae `arc`, `band`, `photo`…). Cada una exporta `{ id, name, style, order, make, fits?, variants? }`: `make` recibe el tamaño de referencia de la familia (cuadrado, 58 o corazón) y `templates/engine.ts` la escala a 37 y 25; `fits` la limita a ciertas formas y `variants` le da un diseño propio para una medida. Para verlas sin navegador: `pnpm tsx tools/render-templates.ts [carpeta/ o archivo] --shape all --out .render/x.png` (`--full` con guías; `--motifs` muestra fondos, figuras y fuentes).

## Productos: polos, gorros, tomatodos, autos y stickers

El mismo editor de los botones (capas, textos, fuentes, formas, paletas, grupos, deshacer) sirve para cinco productos más. Se eligen arriba, en el menú **Producto y medida**, o en «Nuevo»; al cambiar de uno a otro el diseño se ajusta y vuelve igual si regresas.

- **Polo**: S a XL, niño 8 y 12; frente, pecho y espalda. **Gorro**: gorra, trucker, de niño y pescador. **Tomatodo**: con asa de 40 y 30 oz, botella de 30 oz y recto de 750 ml; frente y nombre. **Auto**: Geely Coolray (el de siempre), GX3 Pro, Cityray, Azkarra, Okavango y Emgrand, Ford Bronco, Mazda CX-3 y Toyota RAV4; luneta (arriba y las dos esquinas), maletera y parachoques (al centro o a un lado).
- **Las medidas con ≈ son aproximadas**: mide tu polo, vaso o auto con una wincha antes de cortar.
- **Medida a mano**: en el mismo menú, se parte de una de fábrica y se cambia la medida del producto (pecho, ancho del frente, diámetro, ancho de la luneta) y el área de cada zona; avisa si algo no cuadra. Con nombre («Mi Yaris», «Tomatodo de la oficina») queda en **Tus medidas**, junto a las de fábrica, para editarla o borrarla. La escena del producto es la de fábrica, escalada. El diseño lleva los números en su medida (`polo:m@520:frente@260x310`), así que se abre igual en otra computadora o si la medida guardada se borra; una medida que ya no existe cae a la más cercana. La guía y la revisión usan la medida real (qué tapete pide, si entra en la Cricut). Código en `src/lib/productos/medidas.ts` y `superficies.ts`.
- **En el producto**: miniatura en vivo en la esquina del lienzo y, al tocarla, en grande. El diseño sigue las costuras, los pliegues y la curva.
- **Cortar**: revisa (colores, trazos finos, contraste con el producto), descarga un **SVG en mm con un trazo por color de vinil** (en espejo si es vinil textil) o un PNG sin fondo a 300 dpi, y explica cómo se hace.

**Stickers al contorno.** La cuchilla sigue la silueta del propio dibujo, con un borde de ancho y color a elección; no hay una forma fija. Tamaños de 4 a 14 cm. Se imprimen desde **Imprimir**, mezclados en la misma hoja: PDF A4 con 1 mm de borde extra y su SVG de corte, o PNG sin fondo para «Imprimir y cortar». Si un diseño sale en partes sueltas, avisa. En Fotos, **Crear sticker** lo arma de una imagen tuya: con un PNG sin fondo el borde sigue el dibujo y los colores que se ofrecen salen de la imagen (`src/lib/corte/imagen.ts`). Contorno en `src/lib/corte/silueta.ts`, hojas en `src/lib/botones/plancha.ts`.

## Cartas

**Carta** es otro producto de «Producto y medida».

- **Medidas**: las de Cricut (R10, R20 · A2, R30 · A6, R40, S40) y las de papelería (A7, A9, cuadrada, postal).
- **Caras**: el **frente** se cala (lo pintado se corta y deja ver el inserto) y el **interior** lleva la dedicatoria,
  que dibuja el plumón. «Agregar el interior» crea la cara que falta en el mismo proyecto.
- **Armados sin goma**, en el inspector: con inserto (cuatro ranuras en las esquinas), con pestaña, pop-up de caja o
  plana. El doblez puede ir marcado o punteado, y se puede sumar un sobre que cierra con lengüeta. Si usas una tarjeta
  de Cricut ya hecha, solo se cala la tapa en el Card Mat.
- **Cortar** baja un SVG en mm con una pieza por papel y, dentro de cada una, una capa por operación:
  `…-cortar`, `…-marcar` y `…-dibujar`. En Design Space se desagrupa, el doblez va en «Score», los trazos en «Pen», y se
  une con «Attach».
- Las páginas `/tarjeta-andina/`, `/arbol-kantu/` y `/tapa-adviento/` siguen, ahora con «Editar como carta».

Medidas, armados, fuentes y cómo revisar el SVG en Design Space están en `docs/v2/cartas.md`. El código está en
`src/lib/cartas/`.

## Proyectos

**https://qillqa.luandaja.dev/proyectos/** · 901 plantillas (635 de botón, que casi todas salen también como sticker, y 266 de productos; 223 con hueco para foto) y 96 **sets, parejas, grupos y colecciones**: piezas que van juntas. Se ve **una ocasión a la vez**, elegida en la agenda: arriba «Se viene», las tres fechas más próximas con cuánto falta (`src/lib/proyectos/fechas.ts`, calendario del Cusco: compadres y comadres, Cruz Velacuy, Corpus…); «Todo el año», plegado, con las demás; y las ocasiones sin fecha por tema: Momentos de la vida, Tu gente, Lugares y viajes, **Logros** (insignias bordadas y medallas, y números y récords), Deportes, Comida e «Y además» (`src/lib/proyectos/secciones.ts`; una ocasión nueva sin tema cae sola en «Y además»). **Una pieza en varias secciones**: cada plantilla o proyecto tiene una ocasión principal (`occasion`) y puede mostrarse además en otras con `also: ['Deportes']`. Solo cuando de verdad sirve en las dos («Mis primeros 10K» es logro y es de Deportes; un polo de fútbol cualquiera no es un logro); ante la duda, una sola. En la búsqueda y en «Ver todo» sale una vez, y los diseños guardados no cambian (regla en `src/lib/proyectos/ocasiones.ts`). Arriba va su proyecto principal sobre el tapete; el buscador mira en todas, también en lo escrito dentro de cada diseño, y «Sigue con» retoma lo último guardado. Abrir uno trae todas sus piezas al editor, con sus capas (se guardan con el primer cambio), y una tira arriba del lienzo para pasar de una a otra. Volver a abrirlo retoma las tuyas («Crear otro» hace una copia nueva).

**Máster y piezas.** En un proyecto, las capas que las piezas tienen en común son el máster: cambiar una la cambia en todas, a la escala de cada talla. El nombre, el número o la foto de cada uno son solo de su pieza. «Capas» las muestra en dos listas y, con una capa elegida, «En todas / Solo esta» la pasa de un lado al otro; «Misma letra y color en todas» iguala el estilo sin tocar los nombres. Lo que en una pieza ya era distinto (otro color) se respeta. En los grupos, «Personas» suma una pieza por cada nombre que escribas. Deshacer alcanza a todas las piezas. Código en `src/lib/proyectos/maestro.ts`.

Código: catálogo de productos, medidas y colores en `src/lib/productos/catalogo.ts`; corte en `src/lib/corte/`; vista en el producto en `src/lib/mockups/`. Plantillas de productos, **una por archivo**, en `src/lib/proyectos/plantillas/<carpeta>/`; proyectos en `src/lib/proyectos/colecciones/`. Las imágenes de los productos son propias: se calculan con `node generadores/mockups/render.mjs <escena>` (ver `generadores/mockups/README.md`).

**Lo que necesitas** (en la tira de piezas, en Cortar y en Imprimir) suma todo el proyecto según las copias: prendas por talla y color, largo de vinil por color para rollo de 30, 50 o 60 cm, juegos para botón o imán, hojas, cinta y herramientas. Se marca lo que ya tienes, se agrega lo que falte y se envía o copia como mensaje. Cantidades en `src/lib/productos/materiales.ts` (puro, con pruebas).

## Calibrar

**https://qillqa.luandaja.dev/calibrar/** · para que lo impreso caiga donde corta la Cricut. Se imprime una hoja de prueba con cinco aros, la Cricut corta un hueco en el centro de cada uno y una **foto** de la hoja (no sale del equipo) mide cuánto se aparta: desfase, escala y giro. También se puede medir con regla. Al guardar, corrige todo lo que se descargue después en ese navegador («Copiar enlace» la pasa a otro):

- **PDF A4**: se mueve, estira y gira lo impreso. El SVG no lleva el desfase: Design Space no respeta la posición del archivo.
- **PNG para Cricut**: el contorno se queda y el dibujo se corre dentro. Tiene su propia hoja de prueba, porque ahí imprime Design Space.
- **Tamaño del corte**: con un cuadrado de 100 mm; corrige todos los SVG, también los de productos.

Sin calibrar, los archivos salen iguales que antes. El cálculo está en `src/lib/calibracion/` (`ajuste`, `hoja`, `foto`), sin depender del navegador y probado con fotos simuladas. El PNG suelto de un diseño no se corrige: su tamaño lo decide el programa con que se imprime.

## ¿Qué entiende cada programa?

| | Capas por pieza | Texto editable |
|---|---|---|
| **Affinity** (SVG editable) | Sí: cada pieza es un grupo con su nombre. | Sí, si tienes instalada la fuente (JetBrains Mono Bold). |
| **Cricut Design Space** (SVG para Cricut) | Sí: al subirlo, desagrupa y cada pieza es una capa que puedes mover, ocultar o borrar. | No. Design Space convierte el texto de un SVG en forma, así que la descarga ya lo trae en curvas. Para cambiar la frase allí, escríbela con su herramienta de texto. |

Si mueves piezas en Design Space, al final usa **Soldar** (*Weld*) o **Adjuntar** (*Attach*)
para que se corten en su lugar.

## Agregar un diseño

1. Pon el SVG en `public/designs/`. Cada pieza va en un `<g id="…" data-label="…">`.
   Los textos van como `<text>` con `font-family="JetBrains Mono"`; con `data-fit-width`, el texto
   no pasa de ese ancho.
2. Crea `src/content/designs/<id>.md` con el título, la medida en mm, el material y una
   explicación para cada capa (mira los que ya están).

Los scripts de `generadores/` (Python con shapely) son los que hicieron los SVG con capas:

```bash
QILLQA_DESIGNS=public/designs python generadores/tarjeta-andina.py
```

## Desarrollo

```bash
pnpm install
pnpm dev      # http://localhost:4321/qillqa/
pnpm build
pnpm check    # chequeo de tipos (astro check)
# diseños privados: sus ids en src/privados.json; se ven con pnpm dev y no se publican
# versión: sube sola en cada push a main (un merge: 2.4 → 2.5; un commit suelto: 2.4.0 → 2.4.1); se ve en el pie y en Más ▾
pnpm test     # happy paths: compartir, plantillas y medidas, hoja A4, paletas, recolor, marcos
```

Los tests (`tests/*.test.ts`, `node:test` + tsx, sin navegador) se corren en local antes de subir. En GitHub están apagados para no gastar cómputo y se piden con `[test]` en el mensaje del último commit o con la casilla «pruebas» al lanzar el workflow a mano; si sube alguien que no es el dueño del repo, corren solos. Cuando haya más desarrolladores, se dejan siempre encendidos con `gh variable set TEST_ALWAYS --body true` (y se apagan con `--body false`). Cada push a `main` publica el sitio en **Cloudflare Pages** (https://qillqa.luandaja.dev/, desde la raíz) y, mientras dure la mudanza, también en GitHub Pages (`.github/workflows/deploy.yml`, en `/qillqa/`).

Cloudflare arma con `pnpm check && pnpm test && pnpm build`, publica `dist` y necesita la variable `PNPM_VERSION=12.16.1`; Node sale de `.node-version`. La dirección la decide `CF_PAGES` en `astro.config.mjs`. Para probar esa versión en local: `CF_PAGES=1 pnpm build`.

**Versión automática.** El primer paso de `deploy.yml` corre `tools/version.mjs`: si lo que llegó a `main` es un merge sube el número del medio (2.4.0 → 2.5.0) y si es un commit suelto, el último (2.4.0 → 2.4.1). Lo guarda en `main` con un commit «Versión x.y.z» del bot y el sitio se arma con ella. Por eso, después de cada push, `git pull` antes de seguir. Si un commit cambia `version` a mano (para saltar a 3.0.0, por ejemplo), se respeta. Cloudflare arma dos veces, la segunda ya con la versión nueva.

Los diseños guardados viven en el navegador y son de cada dirección: los de luandaja.github.io no aparecen solos en el dominio nuevo.

## Dibujo con plumón (v2.5)

La Cricut **dibuja** en vez de cortar. En el editor, cada capa se corta o se dibuja con el plumón que se elija (grupo
«Cricut»). En la carta y en la lámina, el grupo «Plumón» pone uno solo para todo. Hay letras «Para plumón» de un solo
trazo (Cursiva y Rótulo técnico), y el lienzo muestra la punta real. La **lámina** (A6, A5, A4 en cartulina de color)
es un producto, y los planos tipo blueprint son plantillas editables: título, rótulo, cotas y fecha se escriben, y cada
vista se mueve y escala. El SVG para Design Space lleva una capa por operación y por plumón. Los SVG de referencia
siguen en `pnpm tsx tools/plumon.ts dedicatoria | planos`. Investigación, licencias, cómo probarlo y cómo está hecho:
`docs/v2/dibujo-con-plumon.md`. Código en `src/lib/plumon/`.
