# v2.5 (prototipo): que la Cricut dibuje con plumón

Estado al 17 de diciembre de 2026: **ya está en el editor** («En el editor», abajo). Cada capa se corta o se dibuja,
hay letras «Para plumón» en el selector, la lámina es un producto y los planos son plantillas editables. El motor
sigue en `src/lib/plumon/` y `pnpm tsx tools/plumon.ts` sigue armando los SVG de referencia. Nada de esto se probó
aún en la Maker: abajo están las pruebas que faltan («Cómo probarlo»).

![Dedicatoria](plumon/dedicatoria.png)

## Qué hace Design Space con un SVG

Lo que dice Cricut, lo que dice la comunidad y lo que no está confirmado:

| Pregunta | Respuesta | Fuente |
|---|---|---|
| ¿En qué operación entra un SVG? | Todo entra como **Basic Cut** (cortar). | JenniferMaker, *SVGs Made Simple*, lección 3 (2023). No hay texto de Cricut que lo diga así. |
| ¿Hay forma de que entre ya como **Pen / Draw**? | **No se conoce ninguna**: ni atributos, ni nombres de grupo, ni colores, ni nombre del archivo. Siempre se cambia a mano. | Ninguna fuente de Cricut ni de la comunidad muestra otra forma (búsqueda de dic. 2026). |
| ¿Cómo se separan las capas? | «Los SVG suben como fueron diseñados» y los archivos con capas «se separan en capas automáticamente», agrupados. Ayuda de Cricut: se separan **por color**. | help.cricut.com, art. 360009556313 (mar. 2026) y 360009553213 |
| ¿Lee el `stroke`? | Según la comunidad, lee el **relleno** (`fill`), ignora `stroke-width` y las clases CSS, y rellena las formas sin relleno. | craft-ily.com, crafty-crafter.club (no oficial) |
| ¿Qué no acepta? | Rellenos de patrón o degradado, máscaras, texto vivo (hay que pasarlo a curvas), imágenes enlazadas. Máximo **5 000 trazados** por SVG. | help.cricut.com 360009553213 y 360009556313 |
| ¿Respeta los mm? | No confirmado. Hay quejas de tamaños cambiados (72 vs 96 ppp). Hay que **medirlo** al subir. | cut-above.helpscoutdocs.com, foros de Adobe |
| ¿Cierra los trazos abiertos? | **No confirmado.** En otros programas de corte, un trazo abierto se cierra con una recta del final al principio. | foro de Make The Cut (2010) |
| ¿Cómo queda el dibujo sobre la pieza? | Se eligen todas las capas y se usa **Attach** (Adjuntar): lo dibujado sale en su sitio sobre lo cortado. Sin Attach, Design Space reacomoda cada capa para ahorrar material y el dibujo cae en otro lado (o en otro tapete). **Flatten** es para «Imprimir y cortar», no para el plumón. | help.cricut.com 26922998476183 (sept. 2026), 360009380514, 360009387274; craftwithsarah.com |
| ¿Y el orden? | Design Space pide cada herramienta cuando toca. En la **Maker 5** el portaplumón y la abrazadera se mueven juntos: hay que sacar el plumón antes de cortar. | help.cricut.com 42865106448279 |
| ¿Por qué el texto sale con doble línea? | Una fuente normal (TTF/OTF) es un contorno cerrado: el plumón dibuja el borde de cada letra. Para escribir de verdad hace falta una fuente de **un solo trazo** (en Design Space, el filtro «Writing»). | help.cricut.com 5280755261719; cut-above.helpscoutdocs.com art. 232 |

### Lo que hace el SVG de qillqa por eso

- **Un grupo por capa**, con nombre `<pieza>-<operación>` (`tarjeta-cortar`, `tarjeta-marcar`, `tarjeta-dibujar`)
  y `data-operacion`. Design Space no lee esos atributos: son para nosotros, para las pruebas y para las cartas.
- **Un color de relleno distinto por capa**: así Design Space separa cada capa aunque solo lea el relleno. El color
  no es el del plumón: el plumón se elige al poner «Pen».
- **Trazos de ida y vuelta**: cada línea abierta se escribe `M a L b L c L b Z`. Si Design Space cierra el trazo, el
  cierre cae sobre la misma línea y no aparece una raya nueva. El costo: el plumón pasa dos veces (un poco más de
  tinta). En el lienzo una capa así no se ve mientras sea «Basic Cut»: no tiene área. Aparece al ponerle «Pen».
- **En mm** (`width="210mm"`, `viewBox` en mm), con el corte primero (debajo de todo).
- Cada capa es **un solo trazado** con muchos subtrazos: una lámina A4 es una docena de `<path>`, lejos de 5 000.

### «Que se importe como editable»: qué se puede y qué no

Editable en Design Space quiere decir que llega **en capas sueltas, cada una con su operación**:

- **Sí**: cambiar cada capa a Pen, Score o Cortar; elegir el plumón y su color; ocultar una capa (la cuadrícula de
  cruces, por ejemplo); mover, girar o cambiar el tamaño de todo junto; desagrupar; Attach.
- **No**: cambiar el **texto**. Design Space no lee `<text>` de un SVG. La dedicatoria llega como dibujo: para
  cambiar una palabra se vuelve a generar en qillqa. Tampoco se puede cambiar la letra ni el grosor de la línea, que
  lo pone la punta del plumón.
- **Ojo con escalar**: si se agranda o se achica, la letra cambia de alto pero la punta no. Por eso qillqa calcula el
  alto mínimo de la letra según el plumón (ver «Plumones»).

## Letras de un solo trazo

| Fuente | Qué es | Licencia | Uso aquí |
|---|---|---|---|
| **Hershey** (Script 1, Simplex, Gothic…) | Fuentes vectoriales de A. V. Hershey (NBS, EE. UU., 1967). Polilíneas sobre una cuadrícula. | Libre para cualquier uso, también comercial, **si** se distribuyen los reconocimientos (Hershey en el NBS y James Hurt, Cognition Inc.) y no se usa el formato NTIS. fedoraproject.org/wiki/Licensing/HersheyFontLicense | **Sí**: *Hershey Script 1*, cursiva para dedicatorias. La licencia completa va dentro de `letras/hershey-script.ts`. |
| **EMS** (Evil Mad Scientist, 28 familias) | Fuentes SVG de un trazo para plóteres; las incluye Inkscape («Hershey Text»). | Derivadas de fuentes con SIL OFL; la licencia de cada una va dentro de su SVG. gitlab.com/oskay/svg-fonts | Se pueden sumar con `tools/plumon-fuente.ts`. |
| **Relief SingleLine** | Sans de un trazo, con SVG font, OTF-SVG y TTF. | SIL OFL 1.1. github.com/isdat-type/Relief-SingleLine | Candidata para texto de palo seco. Ojo: su TTF es de contorno cerrado («por definición»). |
| **1CamBam_Stick** | Fuentes «stick» para CNC. | **Licencia no encontrada**: no usar. | No. |
| **Rótulo** | Letra técnica (idea de ISO 3098 tipo B) dibujada para qillqa: mayúsculas, números, tildes, ñ, «Ø», «±», «°», «ª», «º» y las unidades en minúscula. | Propia. | **Sí**: los planos. |

Lo nuestro viene de la conversión de Evil Mad Scientist (2019) del SVG de Hershey Script 1 (copia local en otra app
de esta Mac; no se bajó nada). La Hershey es angulosa: el motor la suaviza (Catmull-Rom) sin redondear las esquinas
de verdad. **Sus números son «dúplex»**: cada cifra tiene dos trazos paralelos, así que en la cursiva un número sale
más grueso. Si molesta, se cambian por los de otra fuente.

Una fuente TTF/OTF no puede ser de un solo trazo: sus contornos siempre se cierran. Hace falta SVG font u OTF-SVG.

## Plumones

Fuente: help.cricut.com 360009382574 (sept. 2026) y fichas de producto.

| Plumón | Punta | Sobre papel oscuro |
|---|---|---|
| Fine Point | 0,4 mm | no (negro y colores) |
| Extra Fine | 0,3 mm | no |
| Gel | 1,0 mm | no |
| Glitter Gel | 0,8 mm | a medias |
| **Opaque Gel** (trae blanco) | 1,0 mm | **sí**: «para materiales claros y oscuros» |
| **Acrylic Gel** (trae blanco) | 1,0 mm | **sí**: «cubre bien incluso en materiales oscuros» |
| Metallic (plata, oro) | 1,0 mm | sí |
| Permanent | 1,0 y 2,5 mm | — |
| Calligraphy | 2,0 / 2,5 mm (de terceros) | ya no figura en la lista de Cricut |

- **No hay plumón blanco fino**: el blanco más delgado es de 1,0 mm. Con esa punta, una letra de 2,5 mm se empasta.
  Las láminas por eso usan letra de cota de 3,2 mm (A4) o 2,8 mm (A5) con plumón de 1 mm, y 2,6 / 2,2 mm con uno de
  0,4. El rayado se separa a 2,6 veces la punta, y la línea gruesa con un plumón fino se dibuja dos veces (corrida
  0,3 mm).
- Maker, Maker 3 y Maker 4: el plumón va en la **abrazadera A** con su adaptador (el de 2,5 mm sin adaptador). La
  **Maker 5** no tiene abrazadera A y usa los plumones nuevos con el símbolo universal. help.cricut.com 26322630938647.
- Plumones de otras marcas: solo con adaptadores no oficiales; un blog advierte que puede afectar la garantía.

## Tamaño

- Tapetes de la Maker: 12 × 12 in y 12 × 24 in. Lo máximo que corta o dibuja es **11,5 × 11,5 in (292 × 292 mm)** en
  el de 12 × 12 (help.cricut.com 26281240513431). No se encontró un límite aparte para dibujar.
- **A5 (210 × 148)** entra entera. Se puede dibujar y además cortar la hoja de una cartulina de 12 × 12
  (`*-con-corte.svg`).
- **A4 (297 × 210)** entra en el tapete, pero sus 297 mm pasan los 292: no se puede recortar la hoja. Las láminas A4
  dejan marco de 10 mm, así que lo dibujado mide 277 × 190 mm y sí entra. La hoja A4 se pone a mano en el tapete.
- Las pruebas (`tests/plumon.test.ts`) revisan que ninguna lámina pase de 292 mm.

## El motor

En `src/lib/plumon/`, sin navegador y con pruebas:

- `tipos.ts`: punto, trazo (línea abierta), capa (`dibujar | cortar | marcar`), plumones, hojas.
- `fuente.ts`: `escribir(texto, fuente, { alto, ancho, alinear })` → trazos en mm, con renglones que pasan al
  siguiente si hay ancho y la lista de letras que faltan. `mayusculas()` deja las unidades en minúscula («12,5 m»).
- `letras/`: `hershey-script.ts` (generado) y `rotulo.ts` (a mano). Una fuente nueva: un archivo que cumpla
  `Fuente` y una línea en `letras/index.ts`. Para una fuente SVG de un trazo:
  `pnpm tsx tools/plumon-fuente.ts <fuente.svg> <id> "<Nombre>"` (se niega si el archivo no trae licencia).
- `svg.ts`: `svgDesignSpace(capas, [ancho, alto], { titulo, pieza, abiertos })`.
- `dedicatoria.ts`: `armarDedicatoria(tarjeta, dedicatoria)` → capas para una tarjeta (texto en la cara de adentro,
  doblez marcado, contorno cortado); se achica antes de partir los renglones. `dedicatoriaEnCara()` da solo los trazos.
- `planos/`: el kit de láminas y las láminas.

Vista previa y SVG: `pnpm tsx tools/plumon.ts dedicatoria` y `pnpm tsx tools/plumon.ts planos [id …]`, en
`.render/plumon/` (PNG con el grosor real del plumón, sobre cianotipo o cartulina).

## Blueprints

### Cómo es una lámina de verdad

- **Cianotipo**: Herschel lo presentó en 1842. Es una copia por contacto: fondo azul de Prusia y líneas blancas. Se
  usó en oficinas técnicas desde 1872 y lo reemplazó el diazo (líneas azules sobre blanco) desde los años 40–50.
  en.wikipedia.org/wiki/Blueprint, Scientific American («The Blueprint»).
- **Hoja (ISO 5457)**: margen de 20 mm a la izquierda (para archivar) y 10 mm en los otros lados; marcas de centrado;
  zonas con números arriba y abajo y letras a los lados (sin I ni O); cajetín abajo a la derecha.
  NPTEL, vista previa de ISO 5457 (ANSI webstore).
- **Cajetín (ISO 7200)**: obligatorios el dueño legal, el número de plano, la fecha de emisión y el número de hoja;
  opcionales la revisión, el total de hojas y el idioma. Vista previa de ISO 7200:2004 (iteh).
- **Líneas (ISO 128)**: ejes en trazo largo y punto, finos; rayado de corte en línea fina continua. Las secciones
  delgadas se pueden llenar.
- **Letra (ISO 3098)**: tipo B, trazo de h/10; inclinada a 75°.

### Lo que tiene cada lámina de qillqa

Marco doble con zonas (1…6, A…D), marcas de centrado, cajetín (DIBUJÓ, FECHA, ESCALA, PLANO N.º, UNIDADES, HOJA),
cuadrícula de cruces cada 10 mm que se aparta de los dibujos (en su propia capa: se oculta en Design Space), cotas con
flecha y texto que se lee desde abajo o desde la derecha, ejes, líneas ocultas, rayado, marcas de corte (A–A),
círculos de detalle, líneas de rotura, escala gráfica y norte. Sin marcas, logos ni modelos comerciales.

El margen izquierdo es de 10 mm, no de 20: es una lámina para regalar, no para archivar, y así entra mejor en el tapete.

**Lo que se cambia** (y por eso es plantilla): el nombre de quien dibujó y la fecha del cajetín (`armar({ dibujo,
fecha })`); también el título y el número si se quiere. Un número de plano o un nombre fijo no sirve como plantilla.

| Lámina | Hoja | Qué dibuja | Datos |
|---|---|---|---|
| Teléfono inteligente | A4 h | frente y canto 1:1, espalda 1:2, cámaras 2:1, canto inferior 3:1 | ≈ 147 × 71,5 × 7,8 mm, como los de 2025 (p. ej. 146,9 × 70,5 × 7,2) |
| Cámara sin espejo | A4 h | frente y lateral 1:1, superior 1:2, símbolo del plano focal | cuerpo ≈ 132 × 97 × 80; montura Ø 50 (los sistemas van de 46,1 a 55) y brida de 18 (16–20) |
| Cohete de dos etapas | A4 v | elevación 1:300, vista inferior, cofia en corte, tobera en media sección | ≈ 68 m × Ø 3,7, cofia Ø 5: del orden de un lanzador de hoy (≈ 70 × 3,7 m) |
| Sacsayhuamán | A4 h | planta de los tres muros en zigzag 1:2000, alzado poligonal 1:100, sección | muro mayor ≈ 400 m, muros ≈ 6 m, bloques de caliza de hasta ≈ 9 m y ≈ 125 t, una puerta trapezoidal por muro, Muyuqmarka Ø ≈ 22 m |
| Portada trapezoidal | A5 v | alzado 1:40 con hiladas, dintel y doble jamba; planta cortada a 1 m | jambas a 87°–88° (Puelles 2020, Machupicchu); muro de 0,90 m (Qorikancha); doble jamba de ≈ 0,30 (no verificado) |
| Cantalloc | A5 h | un ojo en planta y en corte 1:250, perfil del puquio | galerías < 1 m, ojos que bajan ≈ 7 m, cada 10–30 m; la espiral es de la restauración de 1987 |
| Cumbemayo | A5 h | planta de un tramo con vueltas a 90° y sección 1:20 | ≈ 9 km (853 m tallados), 35–50 cm de ancho, ≈ 1,5 mm/m, ≈ 3 500 m, más de 3 000 años |

Fuentes de los sitios: en.wikipedia y es.wikipedia (Sacsayhuamán, Tipón, Cumbemayo, Puquios); Andina (Sacsayhuamán,
Cantalloc, Cumbemayo); cuscoperu.com (puertas de Sacsayhuamán); Puelles Escalante, «Ingeniería inka de
Machupijchu», en *Machupicchu. Investigaciones interdisciplinarias* I, Ministerio de Cultura (2020); Schreiber y
Lancho, *Latin American Antiquity* 6 (1995); Deza y Castañeda (2020, Dialnet 7697133). Lo que no se pudo confirmar
va con «≈» o como «esquemático».

El aparejo poligonal sale de un diagrama de Voronoi con pesos (piedras grandes abajo, chicas arriba), relajado para
que no queden cuñas, con la cara un poco hundida y las esquinas apenas redondeadas. El imperial, de hiladas que bajan
de alto hacia arriba, recortadas por las jambas inclinadas. Siempre con la misma semilla: la lámina no cambia entre
descargas.

Falta y quedó investigado: **Tipón** (13 andenes de 1 a 5 m, fuente principal que parte el agua en 2 y luego en 4
chorros que caen ≈ 1,22 m, canal de 0,9 a 0,4 m de ancho; MDPI *Water* 2022 y ASCE 2006).

![Teléfono](plumon/telefono.png)
![Sacsayhuamán](plumon/sacsayhuaman.png)

## Lo que se vende como «blueprint» (revisión, dic. 2026)

Las primeras siete láminas no convencieron: parecen una hoja de especificación de CAD, no un cuadro. Se revisó qué se
vende en Etsy ([blueprint art](https://www.etsy.com/market/blueprint_art),
[patent prints](https://www.etsy.com/market/patent_prints)) y cómo eran los planos de verdad
([Blueprint](https://en.wikipedia.org/wiki/Blueprint), [Commons](https://commons.wikimedia.org/wiki/Category:Blueprints)).

- **El plano real era una copia aburrida.** La cianotipia (Herschel, 1842) copiaba por contacto un original en tinta
  sobre tela; hasta los años 50, cuando entró el diazo. Lo que la gente cuelga no es eso: es un género decorativo que
  toma el azul y las líneas blancas.
- **Lo que más se vende:**
  - Patentes antiguas: bombilla (miles de reseñas), bicicleta, aeroplano de 1903, motores, barcos; en sepia, negro o
    azul.
  - Tres vistas de un vehículo (planta, lado, frente) con pocas cotas: aviones de línea, autos clásicos, F1.
  - Lámina de despiece con paneles numerados: reloj mecánico, motor V8.
  - Cohete con sus etapas y el módulo al lado.
- **Cómo se ven:**
  - Un solo protagonista grande con silueta reconocible y mucho detalle adentro; el resto, aire.
  - Título grande arriba con subtítulo chico, no un cajetín.
  - Nombres de las piezas con líneas guía («hélice», «timón»), más que medidas.
  - Azul marino profundo, cuadrícula muy tenue, marco simple de una o dos líneas, sin zonas ni marcas de centrado.
  - Las patentes llevan «Fig. 1», números de referencia, el número de patente, la fecha y el nombre del inventor
    arriba. Eso se presta para personalizar: «Inventor: Piero · 17 dic. 2026».
- **Lo que no va:**
  - Muchos de los más vistos ya están hechos con IA (escalera de caracol, avión de guerra en sepia); se notan por el
    detalle que no cierra.
  - Los de marca (autos, aviones, naves de películas, logos de agencias): aquí solo modelos genéricos.
  - Despieces con engranajes chicos: con el plumón blanco de 1,0 mm no se leen en A5.

### La primera en estilo cartel: Sony α7C (A4 vertical)

`src/lib/plumon/planos/camara-compacta.ts`. La α7C de 2020. El nombre va en el título, porque así se pidió
(«SONY α7C», con una α propia en la letra técnica); el cuerpo se dibuja sin logo ni letras, y el título y la línea de
abajo se cambian al usar la plantilla.

- **Medidas:** 124,0 × 71,1 × 59,7 mm, 509 g y sensor de 35,6 × 23,8 mm, de la ficha de Sony
  ([UK](https://www.sony.co.uk/electronics/interchangeable-lens-cameras/ilce-7c/specifications)). Nombres de las piezas
  de la [guía de ayuda](https://helpguide.sony.net/ilc/2020/v1/en/index.html).
- **Posiciones:** botones, diales, montura, visor y tapas se midieron sobre las fotos ortogonales del fabricante: frente,
  arriba, atrás y lado. Se escalaron a las medidas de la ficha y se cruzaron entre vistas. La profundidad que dan las
  fotos de arriba (16,1 + 37,6 + 6,0) suma los 59,7 de la ficha. La brida de 18 mm cae justo en la marca del plano del
  sensor.
- **Lámina:**
  - Cuatro vistas a 3:4, alineadas: superior, frente, lateral y posterior.
  - El sensor a tamaño real, con el APS-C punteado.
  - Catorce números de referencia y su leyenda.
  - Franja de datos al pie.
- **Estilo «cartel»** (`estilo: 'cartel'` en `Lamina`): marco doble, título grande, sin zonas ni cuadrícula. Lo nuevo
  del kit sirve para las láminas que vengan: `encabezado`, `franja`, `leyenda`, `ref`, `puntos`, `moleteado` y
  `tapada` (para lo que queda detrás de otra pieza). Las láminas «norma» siguen igual.
- **Plumón:** con el blanco de 1 mm, las líneas quedan a 2 mm o más entre sí; el aro doble de la brida y el moleteado
  fino solo salen con un plumón de 0,4.

## Cómo probarlo en Design Space

Archivos en `docs/v2/plumon/`:

- `dedicatoria.svg`: tarjeta A5 (210 × 148) que se dobla a la mitad, con la dedicatoria adentro.
- `dedicatoria-trazos-abiertos.svg`: la misma con los trazos sin cerrar, para comparar.
- `portada-trapezoidal.svg` y `portada-trapezoidal-con-corte.svg`: lámina A5 para gel blanco sobre cartulina azul.
- `telefono.svg`: lámina A4.

Pasos con la dedicatoria:

1. Cartulina clara A4 o de 12 × 12 in en el tapete StandardGrip. Plumón Fine Point 0,4 negro.
2. Design Space › Nuevo proyecto › **Subir** › `dedicatoria.svg`. Tipo de imagen: el que ofrezca para SVG.
3. Al ponerlo en el lienzo, **medir**: tiene que decir 210 × 148 mm (8,27 × 5,83 in). Si no, apuntar cuánto dice
   (eso responde lo de los 72/96 ppp) y corregirlo con el candado cerrado.
4. **Desagrupar**. Tienen que quedar tres capas: el contorno (negro), el doblez (gris) y la dedicatoria (azul).
   Si la dedicatoria no se ve, es lo esperado: un trazo de ida y vuelta no tiene área mientras sea «Basic Cut».
5. Capa de la dedicatoria › Operación › **Pen** (elegir el Fine Point). Capa del doblez › **Score**. El contorno queda en
   Basic Cut.
6. Elegir las tres › **Attach**. Make it › material «Cardstock».
7. Mirar en la vista del tapete que la letra caiga en la mitad derecha. Dibujar, marcar, cortar.

Qué anotar después:

- ¿La letra salió con **una sola línea** o con contorno? (Debería ser una.)
- ¿Apareció alguna **raya recta** que no estaba (cierre de un trazo)? Repetir con `dedicatoria-trazos-abiertos.svg`: si
  ahí aparecen rayas y en la otra no, Design Space cierra los trazos y la ida y vuelta es necesaria. Si en ninguna
  aparecen, se puede pasar a trazos abiertos (menos tinta).
- ¿El tamaño llegó bien? ¿Las capas llegaron separadas con su color?
- ¿Cuánto demoró?

Con la lámina: cartulina azul oscuro A5, Opaque Gel o Acrylic Gel blanco de 1,0 mm. Mismos pasos; todas las capas
`dibujar-*` a Pen con el mismo plumón (la cuadrícula se puede ocultar). En `-con-corte` la capa de la hoja queda en
Basic Cut y sirve para cortar la A5 de una cartulina de 12 × 12. En A4, poner la hoja en la esquina del tapete y, en la
vista del tapete, correr el dibujo ≈ 10 mm de cada borde.

## En el editor

Las plantillas son solo ayudas: todo lo que hace una plantilla se puede hacer y cambiar en el editor.

- **Cortar o dibujar, por capa.** Cualquier capa (texto, figura, dibujo, ilustración de línea) lleva `op?: 'cortar' |
  'dibujar'` y `plumon?: IdPlumon` (`Base` en `botones/model.ts`). En el inspector, el grupo «Cricut» lo cambia.
  Solo aparece donde tiene sentido: en la lámina, en la carta (interior; el frente si se arma plana o ya hecha) y en lo
  calado. En lo impreso y en vinil no hay plumón, y `opDe` responde «cortar» aunque la capa diga otra cosa.
  `lib/plumon/capa.ts` tiene las reglas.
- **Sin `op`, lo de siempre.** Un diseño guardado antes no cambia: la carta corta su frente y dibuja su interior, la
  lámina se dibuja entera. El plumón de siempre es el que se ve sobre la cartulina: gel opaco blanco 1,0 sobre una
  oscura y Fine Point 0,4 sobre una clara (`plumonPara`).
- **Un solo plumón.** Con nada elegido, el grupo «Plumón» cambia de una vez todas las capas que se dibujan. Lo que se
  agrega después toma ese mismo. Un plano se hace con un solo plumón. La Cricut viene con el **Fine Point de 0,4 mm,
  negro**. Para blanco sobre azul, Cricut solo vende el **gel opaco de 1,0 mm**: las plantillas de lámina no fijan
  plumón y toman el que va con la cartulina.
- **Se ve como sale.** Lo que se dibuja se pinta en el lienzo con la tinta y la punta real del plumón, sin relleno:
  letras de un trazo; figuras y dibujos por su línea (con guiones, si los tiene). Una letra de contorno o una imagen
  quedan huecas (el plumón repasa su borde), y la revisión lo avisa.
- **Letras «Para plumón».** «Cursiva de un trazo» (Hershey Script) y «Rótulo técnico» se guardan como
  `plumon:<id>` en `font`. Se escriben, alinean, curvan y achican a su ancho como cualquier texto (`lib/plumon/texto.ts`).
  Un texto nuevo en algo que se dibuja ya entra con una de ellas. La revisión (`lib/plumon/revision.ts`) avisa:
  - si falta una letra;
  - si la mayúscula queda más chica que lo que la punta escribe sin empastarse: 2,2 puntas de alto, que en una «E»
    deja entre palo y palo un hueco de 0,6 puntas (2,2 mm con 1 mm, 1,8 mm con una fina); con muchas, en un solo
    aviso. Al abrir un plano, lo que queda más chico sube a ese mínimo;
  - si es letra hueca;
  - si la tinta casi no se ve sobre la cartulina.
- **Exportar.** `operacionesDe(d, contorno)` (`lib/plumon/diseno.ts`) separa lo que se corta (contorno de lo que se
  ve) y lo que se dibuja, por plumón. La lámina baja con `laminaSvg`: pieza `hoja`, `hoja-cortar` (y la hoja misma si
  entra en el tapete) y una `hoja-dibujar-<plumón>` por plumón, con `data-operacion` y `data-plumon`. La carta usa lo
  mismo para sus dos caras (`caraDe` en `lib/cartas/dibujo.ts`).
- **Lámina.** Producto `lamina`, zona `hoja`, en A6, A5 y A4, horizontal o vertical, sobre cartulina de color (azul
  cianotipo, azul marino, negro, verde, vino, blanco, crema, kraft). Técnica `plumon`.
- **Planos como plantillas.** El kit (`planos/kit.ts`) recuerda cada parte (marco, vistas, cajetín, leyenda,
  cuadrícula) y cada texto sin aplanar. `planos/editor.ts` los pasa a capas:
  - cada parte es un dibujo de línea que se mueve y escala;
  - cada texto (título, rótulo, cotas, fecha, notas) es una capa en «Rótulo técnico», en el mismo sitio;
  - lo de una vista va en un grupo: un toque mueve la vista con sus cotas, y doble toque elige una sola capa.
  
  Las plantillas están en `proyectos/plantillas/laminas/`, una por plano. Las letras de las zonas del marco quedan en el
  dibujo del marco.

## Con cartas

(Historia: así se acordó antes de que hubiera editor. Hoy el interior se arma con `caraDe`, «En el editor».)

La sesión de cartas (rama `feat/cartas-cricut-bda70a`, commit `b7117fd`; aquí no se toca su código) arma la tarjeta y
deja lo que dibuja el plumón en una sola función: `dibujoDe(d, contorno): string[]` en `src/lib/cartas/dibujo.ts`
(los `d` en mm, con origen arriba a la izquierda de la cara interior). Hoy esa función da el **contorno** de las
letras: letra hueca. En el SVG sale como un solo path `{pieza}-trazos` dentro de `{pieza}-dibujar`.

Lo que ya está alineado en su rama:

- Ninguna capa lleva `fill="none"`: cada una tiene relleno de su color, así Design Space las separa.
- Ranuras, guiones y dobleces son segmentos de dos puntos: si Design Space los cierra, el cierre cae encima.
- Los mismos grupos: `<g id="tarjeta" data-pieza>` con `tarjeta-cortar`, `tarjeta-marcar` y `…-dibujar`, y
  `data-operacion`, como `svgDesignSpace(…, { pieza: 'tarjeta' })`.
- No hay campo `op` en la capa: en el producto `carta`, la cara `interior` entera es «para dibujar».

Al juntar ramas, solo cambia `dibujoDe`:

```ts
import { dedicatoriaEnCara } from '../plumon/dedicatoria';
import { escribirEn } from '../plumon/fuente';
import { FUENTES } from '../plumon/letras';
import { dDe } from '../plumon/svg';

// texto centrado en la cara, con firma abajo a la derecha
const trazos = dedicatoriaEnCara(anchoCara, altoCara, { texto, firma, alto: 6 });
// o respetando dónde puso la persona el texto:
// escribirEn(texto, FUENTES['hershey-script'], [x, y], { alto, alinear }).trazos
return trazos.map((t) => dDe(t)); // ida y vuelta
```

Además, la revisión de la cara interior usa `PLUMON` (cap 3 mm, línea 0,4 mm) en `src/lib/cartas/armado.ts`; al
juntar, conviene que lea el grosor de `PLUMONES` en `src/lib/plumon/tipos.ts`. El editor de la carta mostraría la letra
de un solo trazo en vivo con el grosor del plumón elegido, y avisaría si queda más chica que el mínimo de ese plumón.

## Pendiente

- Probar en la Maker (arriba) y anotar los resultados aquí.
- Lámina de Tipón; más fuentes (una EMS de palo seco, Relief SingleLine); números de un trazo para la cursiva.
- Un plano abierto con un plumón fino no duplica las aristas gruesas (el kit las dobla al armarse, con el plumón de
  entonces): si se cambia a 0,4 mm, las aristas quedan del mismo grosor que las cotas.
- La caja de un texto de un trazo es un poco más alta que sus letras.
