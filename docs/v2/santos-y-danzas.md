# Santos del Corpus y danzas de Paucartambo

Notas y fuentes de dos colecciones que crecen en Proyectos y de los 30 recursos que salen de ellas en Elementos › Recursos:

- **Los santos del Corpus** (`cor-col-santos`, ocasión Corpus Christi): las 15 imágenes que bajan a la Catedral, cada una en su anda (`plantillas/cusco/cor-santo-*.ts`, ayudantes `_corpus.ts` y `_atributos.ts`).
- **Las danzas de Paucartambo** (`vir-col-danzas`, ocasión Virgen del Carmen): 15 comparsas de la Mamacha Carmen, cada una con su máscara, su tocado y lo que lleva en la mano (`plantillas/cusco/vir-danza-*.ts`, ayudante `_paucartambo.ts`).

La investigación se hizo el 17-12-2026. Las dos partes de abajo son las notas tal como se armaron: cada dato con su fuente y con lo que no se pudo confirmar. Primero va lo que se decidió al dibujar.

## Cómo se dibujó y qué se decidió

**Técnica.**
- Santos: la de la pintura cusqueña de la serie del Corpus (s. XVII), que es la que fijó cómo se ven estas imágenes:
  - fondo de damasco;
  - el anda de plata repujada con sus espejos;
  - el manto en triángulo de las vírgenes, con brocado de oro en motivos chicos y parejos (flor, punto, estrella, rama);
  - caras de ojos almendrados, cejas altas y chapas.
- Danzas: la del bordado de Paucartambo:
  - terciopelo con galón de oro, lentejuela y espejitos;
  - las máscaras de malla de alambre llevan la trama a la vista; las de yeso van lisas con su brillo de esmalte.
- La máscara se dibuja como un objeto, con su filo, y no como una cara exagerada. Las narices, las cejas, los bigotes y las lágrimas son los que tallan los mascareros; no se añade nada.

**Para que encajen.**
- Santos: rosas de plata en x = ±25 y una cartela de oro con ovas cada 2,5 mm. El nombre va a la misma altura en las 15 piezas.
- Danzas: flores bordadas en x = ±25 y un galón con lentejuelas y fleco.
- En las dos, la parroquia o lo que representa la danza va en chico, rodeando una esquina.

**La pieza con foto.**
- Para la imagen o la comparsa que no está dibujada hay una pieza con tu foto: `cor-santo-foto` y `vir-danza-foto`.
- Lleva las mismas uniones y un marco dorado (santos) o bordado (danzas).
- Es la única pieza que pregunta el nombre y que cambia de tono:
  - santos: «Imagen» y «Parroquia»;
  - danzas: «Comparsa» y «Personaje».
- Los dibujos traen ya su nombre (capas «Santo» o «Danza») y sus colores.

**Decisiones de contenido.**
- **Orden.** Se usa el más citado (Millones 2000, Slaby 2013, RPP 2025). Las vírgenes van en su propio grupo («Vírgenes») en la lista de modelos.
- **Santiago** va a caballo con la espada en alto. La talla pisa a un soldado caído [F8], pero aquí no se dibuja: en una pieza suelta se lee como una burla, y el santo se reconoce igual por el caballo blanco y la espada.
- **San Blas** lleva mitra y báculo, que es lo propio de un santo obispo. Ninguna fuente leída describe esta talla (ver su ficha). **Falta confirmarlo con una foto de la imagen**; si no los lleva, se corrigen en `cor-santo-san-blas.ts`.
- **La Purificada** es la Candelaria de San Pedro, con quitasol y tórtolas, no la Asunción.
- **La Linda** es la Inmaculada, con la luna y dos angelitos.
- **La Virgen de los Remedios** sale de Santa Catalina desde 1980.
- **La Natividad de la Almudena** se pinta morena.
- **Qhapaq Negro.**
  - Se dibuja la máscara negra de pasta con sus filetes de oro y las lágrimas blancas del caporal.
  - La boca va cerrada y no se exagera ningún rasgo.
  - Las cadenas recuerdan a los esclavos de las minas, que es lo que la comparsa dice de sí misma.
- **Saqra.** Asoma sobre las tejas, porque así se esconde de la Virgen en la fiesta.
- **Chukchu.** El enfermo de terciana va pálido y abrigado, sin burla.
- **Danzas no dibujadas: Negrillo, Misti Qanchi, Pawqartampu y Danzaq.** Hay muy poco publicado sobre su máscara y su traje (ver la segunda parte), así que van con la pieza de foto. Los nombres que se sugieren al escribir son los de las 15 dibujadas.

---

### Segunda vuelta: tres pilotos antes de rehacer el resto

Una revisión a ciegas de las 30 piezas encontró que todas compartían el mismo muñeco: la misma cara, el mismo cuerpo en campana o
en domo, manos como mitones, máscaras que no se leían como objetos y un brocado que parecía confeti. Antes de rehacerlas todas se
rehicieron tres pilotos para que el usuario los apruebe: **Virgen de Belén**, **Qhapaq Qolla** y **Qhapaq Ch’unchu**.

- `cusco/_imagen.ts`, sistema nuevo para las imágenes de vestir:
  - el rostro de talla policromada: ojos de vidrio con su brillo, nariz recta y rubor apenas;
  - el rostrillo de perlas sobre la toca de encaje;
  - el brocateado como lo pinta la Escuela Cusqueña: tallos de oro que ondean entre flores, encima de la tela y sin sombrearse;
  - el galón con su encaje de puntas;
  - la corona imperial con bonete, diademas, esmaltes y el escudo;
  - el Niño waltado.
- El anda pasa a ser de plata repujada:
  - roleos con su luz y su sombra, espejos en marcos, cornisas de cuentas y brillos verticales;
  - candeleros con su cirio cuando se piden.
- Máscaras de Paucartambo:
  - la malla de alambre se ve como trama en diagonal, con su ribete, sus remaches y el brillo del metal pintado; ya no lleva chapas ni
    planos de talla;
  - las manos empuñan, con los nudillos marcados;
  - el galón de la ropa lleva lentejuelas cosidas.
- Qhapaq Qolla:
  - la nariz larga tejida y cosida;
  - ojos y boca calados con ojal rojo y cadeneta;
  - el aqarapi de mostacilla con borlas de colores;
  - el qepi atado con su soga cruzando el pecho, y la vicuña echada encima;
  - el chicote de cuero trenzado, con su presilla.
- Qhapaq Ch’unchu:
  - el ch’uku es una corona alta de plumas paradas sobre la vincha, no un abanico;
  - las cintas cuelgan del tocado;
  - la chonta va labrada.

Donde la revisión contradecía las fuentes, se quedaron las fuentes:
- el manto naranja con flores azules de Belén, que es el de su pintura del siglo XVIII;
- el Niño waltado;
- la cruz bordada del caporal en el waq’ollo.

Los diseños compartidos no guardan transparencias: los rubores y brillos van ya mezclados con la piel.

## Las 15 imágenes del Corpus Christi del Cusco: guía para ilustrarlas

Investigación hecha el 17-12-2026. Cada dato lleva su fuente; las fuentes están numeradas al final ([F1]…[F14]). Cuando algo **no se pudo confirmar**, se dice. Los distritos marcados con «(geo)» los puse yo por ubicación del templo: ninguna de las fuentes leídas los dice.

---

### 0. Lista verificada y correcciones a las hipótesis de partida

Cinco fuentes independientes dan la misma lista de 15 imágenes (10 santos y santas, 5 vírgenes): RPP 2025 [F9], Slaby 2013 [F4], Flores Ochoa et al. 2009 [F1], Millones 2000 [F2] y cuscoperu.com [F11].

| # | Nombre que usa la gente | Sale de | Distrito |
|---|---|---|---|
| 1 | San Antonio Abad («San Antonio») | Parroquia de San Cristóbal | Cusco (geo) |
| 2 | San Jerónimo («el Doctor», «Doctorcha») | Parroquia de San Jerónimo | San Jerónimo [F1] |
| 3 | San Cristóbal («el viejito», «Patrón San Cristóbal») | Parroquia de San Cristóbal (Qolqanpata) | Cusco (geo) |
| 4 | San Sebastián | Parroquia de San Sebastián | San Sebastián [F1] |
| 5 | Santa Bárbara | Parroquia de Poroy | Poroy [F1][F9] |
| 6 | Santa Ana | Parroquia de Santa Ana | Cusco (geo) |
| 7 | Santiago Apóstol («Patrón Santiago») | Parroquia de Santiago | Santiago (geo) |
| 8 | San Blas | Parroquia de San Blas | Cusco (geo) |
| 9 | San Pedro | Parroquia de San Pedro | Cusco (geo) |
| 10 | San José | Parroquia de Belén | Santiago (geo) |
| 11 | Virgen de la Natividad de la Almudena («Mamacha Nati», «Naticha») | Templo de la Almudena (era viceparroquia) | Santiago [F1] |
| 12 | Virgen de los Remedios | Iglesia del monasterio de Santa Catalina | Cusco (geo) |
| 13 | Virgen Purificada («Candelaria», «la millonaria») | Parroquia de San Pedro | Cusco (geo) |
| 14 | Virgen de Belén («Mamacha Belén»), patrona jurada del Cusco | Parroquia de Belén | Santiago (geo) |
| 15 | Inmaculada Concepción, «La Linda» (de la Catedral) | Basílica Catedral (es la anfitriona) | Cusco |

**Correcciones:**
- **«Virgen de la Almudena» y «Virgen Natividad» son una sola imagen**: la Natividad de la Almudena [F1].
- **«Asunción/Purificada»:** la Purificada es la **Candelaria** de San Pedro [F1][F13], no la Asunción. La Asunción sale solo en otra fuente: Bernales [F3] dice que, en la serie del s. XVII, «La Linda» era una talla de la **Virgen de la Asunción**, titular de la Catedral. Hoy todas las fuentes la llaman **Inmaculada** [F1][F2][F9][F13]. Para el dibujo actual conviene usar la Inmaculada.
- **La Virgen de los Remedios de Santa Catalina sí está**, pero es la que se sumó más tarde: participa **desde 1980** [F1, leyenda de foto]. Flores Ochoa explica así que en la Catedral se ponga al centro y no en una de las dos filas [F1].
- **El número cambió con el tiempo.** Pasó de 12 a 15 imágenes en el último siglo [F1]. San Roque y San Benito salían hasta los años 1920 [F1].

**Orden de la procesión** (las fuentes no coinciden del todo):
- **Orden más citado**, el de Millones 2000 [F2], Slaby 2013 [F4], RPP 2025 [F9] y La República 2023 [F10]: San Antonio → San Jerónimo → San Cristóbal → San Sebastián → Santa Bárbara → Santa Ana → Santiago → San Blas → San Pedro → San José → Natividad → Remedios → Purificada → Belén → Linda.
- **Jueves de Corpus según Flores Ochoa et al. 2009** [F1]: San Antonio Abad → San Jerónimo → San Cristóbal → Santa Bárbara → Santa Ana → Natividad → San Sebastián → Santiago → San Blas → San Pedro → San José → Purificada → Belén → Remedios → Linda. Dura unas 4 horas.
- **La «entrada» del miércoles.** Ese día van 14 imágenes desde Santa Clara hasta la Catedral. La Linda no sale porque ya está en la Catedral [F1]. San Jerónimo y Santiago llegan primero a la calle Santa Clara [F1]. San Sebastián espera en la plaza de San Francisco porque su anda no cabe por el Arco de Santa Ana [F2].

**Cómo se ordenan dentro de la Catedral** (dos filas; útil para un afiche o un set de piezas) [F1][F2]:

| Fila «derecha», masculina [F1] | Fila «izquierda», femenina [F1] |
|---|---|
| Inmaculada (Linda) | Virgen de Belén |
| Purificada | San José |
| San Pedro | Santa Ana |
| Santiago | Santa Bárbara |
| San Cristóbal | San Sebastián |
| San Jerónimo | Natividad |
| San Antonio | San Blas |

La Virgen de los Remedios va al centro, detrás de las dos filas. Ojo: Millones [F2] llama «izquierda» a esa misma primera fila porque cuenta mirando hacia el altar.

---

### 1. Ficha por imagen

#### 1. San Antonio Abad
- **Parroquia:** San Cristóbal. Va junto a San Cristóbal también en el Corpus de su barrio [F1]. Sus devotos tradicionales eran el gremio de porquerizos y el antiguo barrio Ccollana [F13].
- **Atributos:** báculo de plata y libro; a sus pies, un cerdo [F13]. La República habla de «sus cerditos», en plural [F10]. No encontré en qué mano lleva cada cosa.
- **Vestido y colores:** no confirmado.
- **Anda:** no descrita en lo leído.
- **Rasgo a 150 px:** el cerdito a los pies más el báculo de plata. Es el primero de la fila [F1][F2].
- **Fuentes:** F13, F10, F1, F8.

#### 2. San Jerónimo («el Doctor»)
- **Parroquia:** San Jerónimo, distrito de San Jerónimo [F1][F9].
- **Atributos:** en una mano, una **pluma de oro**; en la otra, una **iglesia o capilla de plata sobre un libro** con «la llama de la fe» [F13]. Una fuente de 1966 que cita Millones [F2] lo precisa: la pluma va en la mano derecha y la capilla tiene cuatro campanillas en la torre y diez piedras rojas y verdes. Según Andina [F8], a sus pies va un **león**. El capelo y la piedra no están confirmados.
- **Vestido y colores:** un viajero lo describió como una figura «vestida de rojo» como un Papa (citado en [F2]); es decir, rojo cardenalicio. La talla es más alta de lo normal, vigorosa y musculosa [F13].
- **Talla:** mide 2 m y es de cedro. La hizo el escultor indio Luis Ramírez por contrato de 1698, que incluía vestido y **andas de cedro tallado y dorado** [F1].
- **Anda:** pesada. Al despedirse, la inclina ante cada imagen a modo de saludo, y ante las santas más todavía [F1]. Sus cargadores se reparten entre «brazo derecho» y «brazo izquierdo», cada uno con su estandarte [F1].
- **Rasgo a 150 px:** una figura roja muy grande con la iglesita de plata en una mano y la pluma dorada en la otra.
- **Fuentes:** F1, F2, F13, F8.

#### 3. San Cristóbal
- **Parroquia:** San Cristóbal, en Qolqanpata, al pie de Sacsayhuamán. El templo lo fundó Cristóbal Paullu Inca [F1][F3].
- **Atributos:** lleva al **Niño Jesús en el hombro o brazo izquierdo** [F13][F8]. En la mano derecha, un **bastón de varayoq rematado en palmera** [F8]. Ya en el s. XVII se lo pintaba con la palmera como báculo y el Niño sobre los hombros [F3]. Está en actitud de cruzar un río [F13].
- **Vestido y colores:** no confirmados en lo leído.
- **Tamaño:** es **la imagen más pesada** de todas las que salen [F1]. Es un «santo gigante» [F3] y de contextura robusta [F8].
  - Según la tradición oral, su gran peso se debe a una «huaca» escondida en el pedestal [F13][F7].
  - El brazo del Niño se ha roto y restaurado tres veces [F7].
  - Corre el rumor de que en la restauración de 2009 le cortaron las piernas para aligerarlo; los restauradores lo llaman suposición [F7].
- **Anda:** forrada de **tul celeste que imita un río**, con **peces bordados en hilo dorado** y espejos. En las cuatro esquinas lleva personajes de danzas, que cambian cada año [F7]. Hay dos manijas, derecha e izquierda, que forcejean entre sí; a eso le llaman *tankanakuy*. Por eso avanza en zigzag [F7].
- **Rasgo a 150 px:** el gigante con el Niño al hombro y la palmera, sobre un anda azul celeste con peces.
- **Fuentes:** F1, F3, F7, F8, F13.

#### 4. San Sebastián
- **Parroquia:** San Sebastián, distrito de San Sebastián [F1][F9].
- **Atributos:** está **atado a un árbol**. A ese árbol le ponen **ramas frescas de tuano** (*Cedrela*) en unos agujeros de la talla; hoy las traen de Oropesa [F2].
  - En la copa van **loros vivos**, a veces atados de las patas; en 1999 fue un loro de cabeza roja [F2]. Ya en la pintura del s. XVII la copa tenía papagayos [F3][F2].
  - Las **flechas**: en la imagen original, dos son de oro y dos de plata, con piedras [F13].
- **Vestido y colores:** no confirmados. En la pintura del s. XVII tiene una pose manierista, parecida a la de Diego Quispe Tito [F3].
- **Anda:** la más grande, con travesaños; no pasa por el Arco de Santa Ana [F2].
  - La llevan **cuatro grupos de 56 a 64 cargadores** por tanda [F2].
  - El «brazo» derecho viste pantalón plomo y camisa blanca; el izquierdo, pantalón azul marino y camisa blanca [F2].
  - Los cargadores van descalzos [F9][F10].
  - Hace la «carrera» con San Jerónimo [F1][F2].
- **Rasgo a 150 px:** el árbol verde con loros de colores encima del santo flechado.
- **Fuentes:** F2, F3, F13, F1, F9.

#### 5. Santa Bárbara
- **Parroquia:** Poroy, distrito de Poroy [F1][F9].
- **Atributos:** en la mano derecha, una **pequeña capilla (torre) de plata**; en la izquierda, la **palma del martirio, también de plata** [F13].
  - Se dice que controla los rayos [F1]. Es patrona de artilleros y cueteros [F13].
  - Va siempre junto a Santa Ana, porque son «dos mujeres solas». Esa noche duerme en la parroquia de Santa Ana [F1].
- **Vestido, colores y anda:** no confirmados.
- **Rasgo a 150 px:** la torrecita de plata en la mano derecha y la palma en la izquierda.
- **Fuentes:** F13, F1, F9.

#### 6. Santa Ana
- **Parroquia:** Santa Ana, en el barrio de Karmenka [F3][F9].
- **Atributos:** lleva en brazos a la **Virgen niña** [F13]. Es la «patrona de las picanterías» [F8]. Su Corpus parroquial es el 26 de julio [F1].
- **Vestido, colores y anda:** no confirmados.
- **Rasgo a 150 px:** una santa mayor con una Virgen niña en brazos; es la que va siempre junto a Santa Bárbara.
- **Fuentes:** F13, F8, F1.

#### 7. Santiago Apóstol
- **Parroquia:** Santiago [F9][F11].
- **Atributos:** es **la única imagen a caballo** [F8]. Va en un corcel blanco sobre un soldado caído, con la espada en alto y «uniforme de batalla dorado» [F8].
- **Vestido y colores**, según un viajero de antes citado por Millones [F2]:
  - caballo blanco con arreos azul y oro;
  - pelo hasta la cintura, bigote negro y barbita en punta;
  - chaleco bordado, pantalón de felpa roja y manto de seda blanca;
  - espada levantada.
- **Historia:** en la serie del s. XVII está **de pie, sin caballo**, vestido de blanco [F3]. En el s. XVIII cambiaba tres veces de montura durante el recorrido [F3]. Se lo asocia al rayo [F3][F1].
- **Anda:** no descrita.
- **Rasgo a 150 px:** el jinete con espada en alto sobre un caballo blanco.
- **Fuentes:** F8, F2, F3, F1.

#### 8. San Blas
- **Parroquia:** San Blas [F9][F11].
- **Atributos:** junta el índice y el medio de la mano derecha. Es el gesto de bendecir, aunque la broma popular dice que pide dos vasos de chicha [F8]. La República dice que llega «con un atuendo andino» [F10].
  - **No confirmado:** la mitra, el báculo y si ese atuendo es un poncho. Que sea obispo es lo propio del santo, pero ninguna fuente leída describe esta talla.
- **Anda:** no descrita.
- **Rasgo a 150 px:** la mano derecha bendiciendo con dos dedos. Mitra y báculo son probables; verificarlos con foto antes de dibujarlos.
- **Fuentes:** F8, F10.

#### 9. San Pedro
- **Parroquia:** San Pedro, el antiguo Hospital de Naturales, junto al mercado [F1][F9].
- **Atributos:** un **manojo de llaves** y una **tiara pontificia** [F13]. No encontré en qué mano lleva cada cosa. Es patrón de los pescadores y le piden lluvia [F13].
- **Vestido, colores y anda:** no confirmados.
- **Rasgo a 150 px:** la tiara alta y las llaves.
- **Fuentes:** F13, F8.

#### 10. San José
- **Parroquia:** Belén. Acompaña a la Virgen de Belén al salir y al volver [F13][F9].
- **Atributos:** lleva **al Niño Jesús de la mano** y un **cayado** [F8]. La leyenda de la fuente del Congreso está mal redactada; parece decir que lleva al Niño en la mano [F13].
  - **No confirmado:** la vara florida.
- **Vestido, colores y anda:** no confirmados.
- **Rasgo a 150 px:** el santo con un Niño de pie, llevado de la mano, y el cayado.
- **Fuentes:** F8, F13.

#### 11. Virgen de la Natividad de la Almudena («Mamacha Nati»)
- **Templo:** La Almudena, en el barrio de Chimba, distrito de Santiago [F1].
- **Talla:** la hizo **Juan Tomás Tuyru Tupac** en el s. XVII, de una sola pieza de cedro policromado. Se considera su obra maestra. Fue entronizada en 1686 y lleva una astilla de la Almudena de Madrid incrustada en la cabeza [F1].
- **Atributos:** sostiene al **Niño en brazos**; los dos llevan **coronas de oro** [F1].
- **Vestido y rostro:**
  - La gente dice que tiene «color de mestiza», «de chola» [F1].
  - En el rostro tiene una cicatriz casi imperceptible [F1].
  - Su vestimenta es sencilla, y se dice que eso simboliza la honestidad [F8].
- **Anda:** la llevan en hombros su hermandad de cargadores [F1]. El regreso a su templo va con unas 15 danzas cusqueñas y 8 altiplánicas [F1].
- **Rasgo a 150 px:** la Virgen morena con el Niño en brazos, de vestido más sencillo que las demás.
- **Fuentes:** F1, F8.

#### 12. Virgen de los Remedios
- **Templo:** iglesia del monasterio de Santa Catalina de Siena [F1][F9].
- **Atributos:** lleva **tres niños sonrientes**, a los costados y a la espalda [F8]. Andina la llama patrona de la Arquidiócesis [F8]; ninguna fuente oficial que yo leyera lo confirma.
- **Vestido, colores y anda:** no confirmados.
- **Historia:** está en el Corpus desde 1980 [F1].
- **Rasgo a 150 px:** la Virgen rodeada de tres niños.
- **Fuentes:** F8, F1.

#### 13. Virgen Purificada («Candelaria»)
- **Parroquia:** San Pedro [F9]. Flores Ochoa et al. la llaman Candelaria «del mercado» de San Pedro [F1].
- **Atributos:** el **Niño en el brazo izquierdo** y un **cetro en la mano derecha**. Un **ángel le sostiene un quitasol** [F13].
  - Lleva **dos tórtolas en una canastita** [F8].
  - Va muy enjoyada; por eso le dicen **«la millonaria»** [F8].
  - Se la asocia al lucero de la mañana [F13].
- **Vestido, colores y anda:** no confirmados.
- **Rasgo a 150 px:** el ángel con el quitasol detrás de la Virgen.
- **Fuentes:** F13, F8, F1.

#### 14. Virgen de Belén («Mamacha Belén»)
- **Parroquia:** Belén [F9]. Es la **patrona jurada** del Cusco [F8].
  - Probablemente es la imagen más antigua del Corpus y la más venerada [F1].
  - Abre el ciclo de fiestas: el domingo de Pentecostés «baja» al convento de Santa Clara [F1].
- **Atributos:** es una **escultura de talla y de vestir** que lleva **al Niño en brazos**. Unas veces el Niño va vestido y otras **«waltado»**, es decir, fajado con refajos y cintas como se cargaba a los bebés andinos [F1].
- **Corona:** es de orfebrería con **esmaltes y pedrería**. Arriba lleva el escudo del obispo Mollinedo y la remata su cruz pectoral [F1].
- **Vestido y colores:**
  - Sus devotas le cambian vestido y manto cada mes [F1].
  - Las joyas las guardan las clarisas y las eligen para el Corpus [F1].
  - Se dice que tiene el rostro risueño [F8] y que su gesto anuncia si el año será bueno o malo [F1].
  - En la pintura cusqueña que la copia (1740–1760), lleva un **manto triangular** naranja con flores azules y dorado brocateado [F5].
- **Anda:** **de plata labrada y repujada** [F1]. Es la única anda cuya plata está confirmada en las fuentes leídas.
- **Rasgo a 150 px:** el triángulo del manto con la corona alta y el Niño fajado.
- **Fuentes:** F1, F5, F8, F3.

#### 15. Inmaculada Concepción, «La Linda»
- **Templo:** la Catedral. Es la «dueña de casa» que recibe a las demás [F13][F8]. No sale en la entrada del miércoles [F1].
- **Atributos:** las **dos manos juntas** a la altura del pecho, orando. Delante y a sus pies tiene una **media luna de plata** con dos angelitos [F13]. No lleva Niño; por eso encabeza la fila «masculina» [F1].
- **Vestido y colores:** no confirmados. El apodo se debe a la belleza de su rostro [F8].
- **Rasgo a 150 px:** la única Virgen con las manos juntas y sin Niño, sobre una media luna de plata.
- **Fuentes:** F13, F1, F8, F2, F3.

#### Lo que no se pudo confirmar para ninguna imagen
- El rostrillo de las vírgenes y la peluca de cabello natural de cada imagen.
- Los rayos de las coronas, salvo la corona de Belén.
- El número de cargadores de cada anda, salvo el de San Sebastián.
- Qué imágenes llevan palio o espejos, salvo el anda de San Cristóbal, que lleva espejos.

**Lo que sí es general:**
- Las andas se cargan en dos «brazos» opuestos que se empujan entre sí. Por eso la imagen parece ir de un lado a otro, y desde fuera se lee como si «bailara» o fuera a caerse. No se debe al alcohol: a los cargadores les está prohibido beber [F1].
- Las imágenes salen con mantos «con bordados de oro» [F5].
- Delante de todas va la carroza con el **templete de plata del s. XVIII** y la custodia de oro [F1], y un arco triunfal de plata de varias toneladas [F13].

---

### 2. Fuentes leídas de verdad

**Académicas**
- **[F1] Flores Ochoa, Jorge A., et al. *Cuzco, el lenguaje de la fiesta*.** Lima: Banco de Crédito del Perú, Colección Arte y Tesoros del Perú, 2009 (impreso el 27-11-2009). https://www.fondoeditorialbcp.com/assets/pdf/CUZCO-LENGUAJE-DE-LA-FIESTA.pdf
  - Leí el texto completo extraído del PDF. En el texto extraído solo pude leer el nombre de Flores Ochoa; el resto del «registro de autores» no salió.
  - Saqué de aquí: la disposición en la Catedral y su lectura derecha/izquierda; el orden del jueves; el calendario de la entrada, la octava y las despedidas; San Jerónimo (Ramírez, 1698, 2 m, anda de cedro dorado); San Cristóbal, la imagen más pesada; Belén (talla de vestir, Niño waltado, corona de Mollinedo, andas de plata repujada); Natividad (Tuyru Tupac, color mestizo, cicatriz); Remedios desde 1980; los «brazos» de cargadores; el paso de 12 a 15 imágenes.
- **[F2] Millones, Luis. «San Sebastián también desfila en Corpus».** *Senri Ethnological Reports* 18, Osaka: Museo Nacional de Etnología, 2000, pp. 11–45. https://doi.org/10.15021/00002156 (PDF: https://minpaku.repo.nii.ac.jp/record/2164/files/SER18_002.pdf)
  - Saqué de aquí: el orden de la procesión; la disposición en la Catedral en 1999; el árbol con ramas de tuano y loros vivos; el anda de San Sebastián (4 grupos de 56–64 cargadores, uniformes); los atributos de San Jerónimo según una fuente de 1966; la descripción de Santiago a caballo y de San Jerónimo de rojo hecha por un viajero, que Millones cita de Porras 1992.
- **[F3] Bernales Ballesteros, Jorge. «El Corpus Christi: fiesta barroca en Cuzco».** *Actas de las I Jornadas de Andalucía y América*, t. II, Huelva, 1981, pp. 275–290. Repositorio UNIA: https://dspace.unia.es/handle/10334/286
  - Leí el PDF de UNIA. El enlace de core.ac.uk dio error 403.
  - Saqué de aquí: la serie de Santa Ana (15 lienzos de 1680–1685, 12 en el Museo Arzobispal y 3 en la colección Peña Otaegui de Chile; tonos rojizos; unos 2 × 2,5 m); el carro de San Cristóbal (palmera y Niño); San Sebastián (árbol con papagayos, al modo de Quispe Tito); Santiago de pie, de blanco, y en el s. XVIII con tres monturas; Belén con vestidos bordados en oro; «La Linda» como talla de la Asunción; los altares de plata y espejos; los ángeles de tela encolada.
- **[F4] Slaby, Cecilia Marina. «Imágenes de "lo propio" y "lo otro"… Una interpretación de la procesión del Corpus Christi cusqueño y la serie "Les Incas"».** *Espaço e Cultura* (UERJ) 34, 2013, pp. 173–194. https://www.e-publicacoes.uerj.br/espacoecultura/article/download/12273/9532/41792
  - Saqué de aquí: la lista de 15 imágenes con su parroquia y orden, que coincide con RPP.
- **[F5] Maggi, C. A.; Tortello Pérez, M.; Vazelle, L.; Sciorra, J. A. «El sincretismo iconográfico entre la Virgen y la Pachamama».** Universidad Nacional de La Plata, Facultad de Artes (JEIDAP), s. f. https://sedici.unlp.edu.ar/bitstream/handle/10915/192400/Documento_completo.pdf
  - Saqué de aquí: la pintura de Belén de 1740–1760 (manto triangular con forma de montaña, brocateado en oro, corona); la definición del brocateado; la declaratoria nacional de 2004; los bordados de oro de las imágenes.
- **[F6] Aragón Gutiérrez, Y. K. y Aragón Gutiérrez, C. *Religiosidad popular en las festividades en torno al patrón San Cristóbal – Cusco*.** Tesis de licenciatura en Antropología, UNSAAC, 2015 (el repositorio la fecha en 2016). https://hdl.handle.net/20.500.12918/2295
  - El PDF público tiene solo 1 página, la carátula. El resumen que mencionan la forma de cargar *tankanakuy* y la huaca lo vi solo en un fragmento del buscador. Considérala **no leída** en su contenido.
- **[F7] Del Castillo Bellido, Y. K. y García Vargas, S. P. *San Cristóbal, mirando más allá de la imagen*.** Tesis de Ciencias de la Comunicación (producción audiovisual), UNSAAC, 2019. https://hdl.handle.net/20.500.12918/4585
  - Saqué de aquí: el anda de tul celeste con peces dorados, espejos y danzantes en las esquinas; el *tankanakuy* y el andar en zigzag; el Niño restaurado tres veces; la restauración de 2009; el apodo «el viejito»; unas 8 horas de recorrido.
- **[F12] Noriega Guzmán, Carmen Melissa. *Imaginería cusqueña y religiosidad popular*.** Tesis de Ciencias de la Comunicación, UNSAAC, 2011. https://hdl.handle.net/20.500.12918/1090
  - Saqué de aquí: las técnicas de los imagineros cusqueños (maguey, tela encolada o «empastada» con cola de carpintero, yeso, policromado sobre pan de oro, estofado).
- **Zamalloa Jara, Rosa A. *La organización de la festividad de San Cristóbal – Cusco*.** Tesis de Antropología, UNSAAC, 2019. https://hdl.handle.net/20.500.12918/3692
  - El PDF público tiene 2 páginas: solo leí el resumen, que habla de la organización (cargadores, cofradía, músicos) y no trae datos visuales.

**Institucionales y de prensa**
- **[F13] Congreso de la República del Perú, Sala de Arte Tradicional «Joaquín López Antay»: *Quinta muestra de arte tradicional peruano: la fiesta del Corpus Christi*** (leyendas de la muestra, s. f.). https://www3.congreso.gob.pe/Docs/sites/webs/galeriadearte/quinta-fotos.htm
  - Es la fuente principal de atributos: Purificada, San Antonio, Santa Bárbara, San Sebastián, Santa Ana, San Jerónimo, San Pedro, San Cristóbal y La Linda.
- **[F8] Andina. «Corpus Christi: conoce curiosidades de las imágenes que recorren la ciudad del Cusco».** 19-06-2019. https://andina.pe/agencia/noticia-corpus-christi-conoce-curiosidades-las-imagenes-recorren-ciudad-del-cusco-755978.aspx
  - Saqué de aquí: el cerdito, el león, San Cristóbal (Niño y varayoq con palmera), San Blas y sus dos dedos, Santiago a caballo, San José con cayado, Remedios con tres niños, la Purificada con tórtolas y el apodo «millonaria», la Natividad sencilla y La Linda.
- **[F9] RPP. «Cusco: estas son las actividades por la entrada del Corpus Christi».** 18-06-2025. https://rpp.pe/peru/cusco/corpus-christi-en-cusco-estas-son-las-actividades-noticia-1641669
  - Saqué de aquí: la lista de 15 con su parroquia y los cargadores descalzos de San Sebastián.
- **[F10] La República. «Cusco: congregan a vírgenes y santos en plaza».** 08-06-2023. https://larepublica.pe/sociedad/2023/06/08/cusco-congregan-a-virgenes-y-santos-en-plaza-lrnd-402064
  - Saqué de aquí: el orden, San Blas «con atuendo andino» y que 14 imágenes salen de 8 templos.
- **[F11] cuscoperu.com, página del Corpus Christi.** https://www.cuscoperu.com/?p=2235
  - Saqué de aquí: la lista y las parroquias, que coinciden con F9.
- **Andina. «Cusco celebra con fervor y procesiones el encuentro del Corpus Christi con los santos».** 08-06-2023. https://andina.pe/agencia/noticia-cusco-celebra-fervor-y-procesiones-encuentro-del-corpus-christi-los-santos-943102.aspx
  - Saqué de aquí una variante del orden, con San Cristóbal antes que San Jerónimo.
- **[F14] Leibsohn, Dana y Mundy, Barbara. *Vistas: Spanish American Visual Culture, 1520–1820*, ficha «Corpus Christi Procession, Parish of San Cristóbal» (c. 1680, Museo de Arte Religioso del Cusco).** Smith College, 2005. https://www.smith.edu/vistas/vistas_web/gallery/detail/corpus_christi.htm
  - Saqué de aquí: según esta ficha, la serie tiene **16** obras, no 15 como dice Bernales, y los carros con ruedas **serían imaginados**, no usados de verdad. El alférez es don Carlos Huayna Cápac, con tocapus y encaje.

**Buscadas pero NO leídas (no citarlas como leídas)**
- **Carolyn Dean, *Inka Bodies and the Body of Christ: Corpus Christi in Colonial Cuzco, Peru*** (Duke UP, 1999, 312 pp., 51 ilustraciones). Solo leí la ficha de la editorial (https://www.dukeupress.edu/Inka-Bodies-and-the-Body-of-Christ), que resume el argumento: triunfo y alteridad, *tinkuy*. No leí el libro.
- **Declaratoria del Ministerio de Cultura / INC.** Que es Patrimonio Cultural de la Nación desde **2004** lo dicen F5 y una nota del Congreso. No encontré ni abrí el número de la resolución.
- **Repositorio PUCP** (tesis.pucp.edu.pe y repositorio.pucp.edu.pe). Su verificación anti-bot bloqueó la descarga; no leí ninguna tesis de ahí.

---

### 3. Cómo representarlas con respeto

**Qué evitar**
- Caricatura: ojos grandes de dibujo animado, cabezones, sonrisas exageradas o poses de acción. Son imágenes de culto vivo: la gente les reza y las carga descalza [F9].
- Usar las leyendas como chiste: San Cristóbal y la chicha, el cerdito que se pierde, Santiago bullicioso. Esas historias son humor de los propios devotos [F8]; ilustrarlas desde fuera como chiste es burlarse de ellos.
- Inventar atributos. Si no se sabe, mejor dejar el objeto en silueta neutra que poner una mitra o una vara florida que la talla no tiene (ver San Blas y San José).
- Dibujar los rayos de la corona como sol de clip-art. Son piezas de orfebrería; si se dibujan, que se lean como metal recortado.
- Leer a los cargadores como borrachos. El vaivén es el forcejeo de los dos «brazos», no alcohol [F1][F7].
- Separar a Santa Bárbara de Santa Ana en un set: van juntas [F1].

**Técnica gráfica local que sirve**
- **Pintura de la Escuela Cusqueña, y en especial la «pintura de escultura»**, que es pintar la imagen de vestir tal como sale, con su anda y sus joyas [F5]:
  - figura frontal y quieta, «mayestática como icono bizantino» [F3];
  - **manto triangular** con forma de montaña [F5];
  - corona alta;
  - cortinas rojas a los lados [F5].
- **Brocateado:** patrones en oro aplicados encima del manto, sin seguir los pliegues [F5]. En digital: una capa plana de motivos dorados (flores, roleos) sobre un color liso.
- **Paleta de la serie del Corpus:** tonos rojizos dominantes con toques de azul y verde [F3]. Las imágenes visten bordados de oro [F3][F5].
- **Platería de las andas:** plata labrada y repujada, frontales, espejos, candelabros y medias lunas [F1][F3][F13]. Se resuelve con superficies grises con relieve repetido y espejos como placas claras.
- **Imaginería en maguey y tela encolada:** volúmenes de pliegue rígido y policromía sobre pan de oro con estofado [F12]. Sirve de referencia para la caída de los mantos y la textura.
- **Composición:** cada imagen sobre su anda, en friso o procesión, que es la lógica de la serie del s. XVII [F3][F14]. También sirve la doble fila de la Catedral (sección 0) para piezas que encajen entre sí.

---

## Danzas de la Mamacha Carmen de Paucartambo: guía visual con fuentes

Fiesta: del 15 al 18 de julio (algunas fuentes dicen hasta el 19); el 16 es el día central. La fiesta es Patrimonio Cultural de la Nación desde 2006 (INC). Las máscaras lo son aparte, desde 2018.

Cómo leer las marcas de confianza:
- **[V]**: verificado en una fuente oficial o académica que abrí y leí.
- **[P]**: sale de prensa estatal (Andina) o de una ficha de museo que leí.
- **[D]**: sale solo de un blog turístico. Hay que contrastarlo.
- **[F]**: lo vi en una foto publicada de la máscara (museo o artículo) y lo describo yo.
- **[NV]**: no lo pude verificar.

---

### 1. Cuántas son y cómo se llaman

**El número oficial es 19 danzas [V].** Lo fija la **Resolución Viceministerial N.º 084-2018-VMPCIC-MC** (15/06/2018, publicada en *El Peruano* el 20/06/2018). Esa resolución declara Patrimonio Cultural de la Nación los conocimientos y técnicas para hacer las máscaras de Paucartambo, y nombra las danzas así:

> Qhapaq ch'unchu, Qhapaq qolla, Qhapaq negro, Saqra, Contradanza, Qoyacha, Majeño, K'achampa, Awqa chileno, Chukchu, Waka waka, Wayra, Panaderos, Maqt'as, Ch'unchachas, Danzaq, Negrillo, Misti Kanchi y Pawqartampus.

Otras fuentes coinciden en el número:
- **19 comparsas:** Tello Barreda (2020) y la exposición del MAPI.
- **20 comparsas:** La República (2019). Seguramente cuenta aparte alguna danza que no tiene cargo fijo.
- **13 grupos:** Smithsonian (2015). Es un dato viejo o parcial.

**Nombres que se dicen distinto o que no son de esta fiesta:**

| Cómo lo pediste | Qué encontré |
|---|---|
| Siqlla / Doctorcitos | En Paucartambo la danza se llama **Wayra** ("wayralevas"). Así figura en la lista oficial [V: PUCP RSU 2011; El Búho 2025]. |
| Auqa Chileno | La RVM lo escribe **Awqa chileno**. |
| Maqtas o "Pablos" | Los **Pablitos/Pawluchas** (ukukus) son de **Qoyllur Rit'i**, no de la Mamacha Carmen [V: tesis UNSAAC, Chaucca 2018]. En esta fiesta, el nombre correcto es **Maqt'a**. |
| Huayllachas | **No aparece** en ninguna lista de Paucartambo. No la incluyas. |
| Qolla Chuncho / Chuncho Extranjero | **No aparece** en la lista oficial [NV]. |
| Negrillos | Sí está ("Negrillo"). Además, "negrillo" es el nombre de un paso de las Ch'unchachas [P: Andina 2019]. |

---

### 2. Ficha por danza

Las 19, en el orden de la RVM 084-2018.

#### Qhapaq Ch'unchu ("Chunchu rico")
- **Qué representa:** a los guerreros nativos de la selva de **Kosñipata**, la Amazonía que se une a Paucartambo [P: Andina 2015, 2019]. En la fiesta son los guardianes de la Virgen y los rivales de los Qollas [D]. La "guerrilla" contra los Qollas la noche del 17 solo la vi en el resumen de un buscador [NV].
- **Personajes:** el **Rey ch'unchu**, que encabeza; los ch'unchus soldados en dos filas; el **kusillu** ("mono"); y el reicito [P: Andina 2019].
- **Máscara:** de **malla metálica fina** para el rey y los soldados. La del kusillu es de papel o yeso [P: OSU].
  - Rasgos finos y piel clara.
  - Ojos, cejas, nariz y pestañas con línea negra o roja.
  - **Ojos siempre azules**, con una línea roja fina en el párpado.
  - Algunos le agregan un lunar negro y una **monedita en la punta de la nariz** [P: OSU].
- **Traje y colores:**
  - **Unku** puesto como faldón.
  - **Cabellera larga**.
  - **Ch'uku**: un tocado circular de **plumas multicolores** [P: Andina 2015].
  - Que las plumas sean de **guacamayo** no está confirmado [NV].
- **Lleva en la mano:** una **lanza de chonta** [P: Andina 2015].
- **Rasgo a 150 px:** el gran disco de plumas de colores alrededor de una cara clara de malla, más la lanza vertical.
- **Fuentes:** Andina 2015 y 2019; OSU Kawsay Ukhunchay.

#### Qhapaq Qolla
- **Qué representa:** a los arrieros de llamas del **Qollao** (altiplano), que venían a cambiar ch'arki, queso y qañiwa por maíz [V: Tello 2020].
  - Según Tello, el Qolla "no es completamente humano: es una mezcla de hombre y llama". Los danzantes imitan el paso de los camélidos.
  - Es una de **solo dos danzas que le cantan a la Virgen**. Canta en quechua [V: Tello 2020; P: Andina].
- **Máscara:** el **waq'ollo**, una máscara **tejida de lana blanca, roja y negra**, que se teje del cuello hacia la cara y lleva bordados rojos y negros [V: RVM 084-2018].
  - El caporal lleva una **cruz bordada en la frente** [V: Tello].
  - La **Imilla** (dama) es un varón vestido de mujer, con una **pañoleta negra que le tapa la cara** [V: Tello].
- **Traje:**
  - **Montera** adornada con **aqarapi**, unos flecos que representan la granizada que les caía en el camino desde el Collao [V: ARIS 2025].
  - **Lliclla** y waq'ollo de vicuña.
  - A la espalda, un **qepi con una vicuña disecada** [P: Andina 2015].
  - Chalinas [V: Tello].
- **Lleva en la mano:** el caporal lleva **vara** y **chicote "wichu wichu"** [V: Tello].
  - Los cuatro **llameros** cuidan una **llama macho viva**, la "chaska macho", cargada de productos [V: Tello; P: Andina 2019].
  - Ojo: lo disecado es la vicuña del qepi, no la llama.
  - Los **uña qollas** son niños de 2 a 7 años vestidos igual que los adultos.
- **Rasgo a 150 px:** una cara totalmente tejida en blanco, sin facciones, bajo una montera con flecos, y una llama al lado.
- **Fuentes:** Tello Barreda 2020; RVM 084-2018; Martínez-Sagredo y Pino-Vergara 2025; Andina 2015 y 2019.

#### Qhapaq Negro
- **Qué representa:** a los esclavos africanos traídos para trabajar en minas de oro y plata. Según la tradición oral, trajeron su devoción a la Virgen del Carmen desde Lima [P: OSU; Andina 2019].
  - La danza es **devoción y agradecimiento a la Virgen por su liberación**. Con pasos lentos y cantos recuerda "todo el dolor sufrido por sus ancestros" [V: IRA-PUCP].
  - Canta en quechua y castellano [P].
- **Personajes:** el **rey negro** (caporal o mayoral) y los soldados [P: Andina 2015].
- **Máscara:** de **pasta policromada negra y brillante** [V/F: IRA-PUCP; ARIS 2025].
  - En las fotos se ven cejas y filetes **dorados**, ojos de vidrio claros y una boca roja abierta con dientes [F].
  - La máscara del **caporal lleva "lágrimas blancas"**. Según el mascarero Yuri Ordóñez, es un rasgo que ningún artista puede cambiar [V: ARIS 2025].
- **Traje y colores:**
  - Gorro **celeste**.
  - **Batón azul o celeste** con lentejuelas, abalorios o bordados.
  - Un **pañolón con roscones a la espalda** [P: Andina 2015].
- **Lleva en la mano:** **cadenas** [V: IRA-PUCP]. Las matracas solo aparecen en un blog [D].
- **Rasgo a 150 px:** el batón celeste, las cadenas en las manos y las lágrimas blancas en la máscara.
- **Fuentes:** IRA-PUCP *Cuadernos del Museo 3*; ARIS 2025; Andina 2015 y 2019; OSU.

#### Saqra
- **Qué representa:** a **diablillos traviesos** que tratan de tentar a la Virgen y a la gente de la procesión.
  - **Se esconden en los techos y balcones** y sorprenden a los transeúntes [V: IRA-PUCP].
  - Huyen ante la Virgen, en una evocación del purgatorio y el infierno [P: Andina 2015].
  - En otra lectura son ángeles rebeldes. No miran a la Virgen a los ojos, en señal de respeto [P: La República 2019].
- **Personajes:** el **diablo caporal**, los soldados y la **"china saqra"**, que es el personaje femenino [P: Andina].
- **Máscara:** de **pasta policromada**, con rasgos **zoomorfos**, mezcla de diablo y animal [V: IRA-PUCP].
  - En las fotos son caras rojas con **cuernos** (a veces retorcidos, de cabra), orejas puntiagudas, **ojos saltones**, colmillos y lengua [F: IRA-PUCP].
  - Una de ellas tiene forma de pez o ave, con cresta [F].
- **Traje:** **pelucas multicolores**, chaquetas ajustadas y **pantalón corto de seda** [P: Andina 2015 y 2019].
- **Lleva en la mano:** no lo encontré en ninguna fuente [NV].
- **Rasgo a 150 px:** una figura cornuda de cara roja sobre un tejado o balcón, con peluca de colores.
- **Fuentes:** IRA-PUCP; Andina 2015 y 2019; La República 2019.

#### Contradanza
- **Qué representa:** una **sátira del baile de salón colonial**, de origen agrícola y mestizo [P: Andina 2015].
  - El **machu** o caporal es un personaje español del que la danza se burla [P: Smithsonian 2015].
  - Para los danzantes es devoción, no espectáculo: son los únicos que sacan a la Virgen y la devuelven al altar [V: Smithsonian, entrevista a José Venero].
- **Máscara del machu:** de yeso o papel [P: OSU]. Lo que la define:
  - **Nariz enorme y prolongada**. Es un rasgo fijo, que "ningún artista lo va a poder cambiar" [V: ARIS 2025].
  - Cara clara con **mejillas rosadas** y un **gran lunar negro** [P: OSU].
  - Cejas oscuras, arrugas, labios rojos y una gran sonrisa con dientes blancos o dorados [P: OSU].
  - **Bigote largo hecho de cola de caballo o de mula** [P: OSU]. En la foto de ARIS el bigote es trenzado y rubio, y la cara color salmón [F].
- **Traje:**
  - El machu va multicolor.
  - Los soldados llevan **chullo, coraza y pantalón con pedrería, abalorios y lentejuelas** [P: Andina].
  - Los trajes son "glittering multicolored", **bordados a mano**, con calzado hecho por zapatero [V: Smithsonian blog 2015].
- **Lleva en la mano:** el machu lleva un **mazo decorado** [P]. Se oyen chasquidos de látigo [V: Smithsonian blog].
- **Rasgo a 150 px:** la nariz larguísima del machu.
- **Fuentes:** ARIS 2025; OSU; Andina 2015 y 2019; Smithsonian 2015 (dos páginas).

#### Qoyacha
- **Qué representa:** a jóvenes **solteras (qoyachas) y solteros (huaynas)** escogidos. Es una danza mestiza republicana [P: Andina 2015].
  - Hay una tesis PUCP sobre la feminidad en esta danza, *Una señorita a carta cabal…*, pero no la pude abrir.
- **Máscara:** ninguna fuente menciona máscara [NV].
- **Traje:**
  - Mujeres: **montera circular con cintas de color**, abalorios, lentejuelas y cintas labradas.
  - Varones: un traje parecido al de la Contradanza [P: Andina 2015].
- **Lleva en la mano:** [NV].
- **Rasgo a 150 px:** las parejas, ellas con montera plana y cintas de colores colgando.
- **Fuentes:** Andina 2015.

#### Majeño (y Majeña)
- **Qué representa:** a los **arrieros que traían aguardiente de Majes (Arequipa)** con sus recuas de mulas [V: IRA-PUCP; P: Andina].
  - Antes la bailaban los hacendados y sus hijos [P: La República 2019].
- **Máscara:** de **pasta policromada** y expresión alegre [V/P].
  - En las fotos: cara rosada o anaranjada, **ojos claros saltones**, **bigote engominado y piocha** [F: IRA-PUCP].
  - Una variante tiene nariz larguísima y ganchuda [F].
  - La **majeña** tiene cara clara con un lunar [F].
- **Traje:**
  - Sombrero de paja y **saco o abrigo de cuero**.
  - Camisa, corbata y cinchones adornados.
  - **Pantalón de montar con polainas**.
  - **Botas con espuelas**.
  - Chalina de viaje [V: IRA-PUCP; P: Andina 2015].
- **Lleva en la mano:** **botella** de licor, vino o cerveza [V/P].
- **Rasgo a 150 px:** el jinete de sombrero de paja y casaca de cuero, con una botella en alto.
- **Fuentes:** IRA-PUCP; Andina 2015 y 2019; La República 2019.

#### K'achampa
- **Qué representa:** al **guerrero inca**. Es de origen prehispánico [P: Andina 2015; V: ARIS 2025, nota 5].
  - Es la danza cuyo traje "casi se mantiene" sin cambios [V: ARIS].
- **Máscara:** ninguna fuente la menciona. Probablemente va sin máscara [NV].
- **Traje:**
  - **Montera circular**.
  - **Chullo con botones blancos**.
  - Camisa y chaleco adornados.
  - Pantalón corto bordado con lana y seda.
  - Medias y zapatillas blancas. Domina el blanco [P: Andina 2015].
- **Lleva en la mano:** **waraka (honda)** para bailar, además de tablacasaca y ch'uspa [P: Andina 2015].
- **Rasgo a 150 px:** una figura blanca con montera redonda y la honda girando.
- **Fuentes:** Andina 2015; ARIS 2025.

#### Awqa chileno
- **Qué representa:** una **sátira de los soldados chilenos de la Guerra del Pacífico**, que causaron "grandes desmanes y terror" en la población [V: IRA-PUCP].
  - Es una danza mestiza ganadera de origen republicano [P: Andina].
  - Sale sin cargo fijo, así que no aparece todos los años [D].
- **Máscara:** de **pasta policromada** o yeso [V/P].
  - En la foto: cara rosada o anaranjada, ojos azules, mejillas rojas y **bigote rubio rizado con piocha** [F: IRA-PUCP].
- **Traje:** sombrero de paja, camisa, chaleco y **pantalón de montar con polainas** [P: Andina 2015].
- **Lleva en la mano:** Andina menciona **"roncadoras"** pero no dice qué son. Que sean espuelas grandes es mi lectura [NV].
- **Rasgo a 150 px:** la cara clara con bigote rubio en rulos y el sombrero de paja.
- **Fuentes:** IRA-PUCP; Andina 2015 y 2019.

#### Chukchu ("malaria" o "terciana")
- **Qué representa:** a **peones de las comunidades altas que bajaban a las haciendas de la selva**, al caucho, y se enfermaban de fiebres tropicales [P: OSU].
  - En otra versión: el patrón de hacienda enfermo de terciana y sus peones con paludismo [P: Andina 2015].
  - Los personajes son el **doctor, las enfermeras y los enfermos**. Hoy la danza también alude al cáncer y al sida [P: OSU].
- **Máscara:** de yeso o papel, **blanca o amarilla**, pálida [P: OSU; Andina 2015].
- **Traje:** **sombrero, saco, camisa y pantalón blancos** [P: Andina 2015].
- **Lleva en la mano:** [NV]. Tirar harina sobre el público está documentado en otras zonas (Wikipedia), no aquí.
- **Rasgo a 150 px:** una figura toda de blanco con cara amarilla de enfermo.
- **Fuentes:** OSU; Andina 2015; MAPI (mención general).

#### Waka Waka ("Waca waca")
- **Qué representa:** una **sátira colonial de la corrida de toros española** [P: Andina 2015 y 2019].
- **Personajes:** un **toro** y dos o más **toreros** [P].
- **Máscara:** el toro lleva una **máscara de malla negra** [P: Andina 2015].
- **Traje:** el toro **va de blanco**, con una **enjalma prendida a la espalda** [P].
  - El traje de los toreros no está documentado [NV].
- **Lleva en la mano:** el toro lleva **una figura de toro de lidia** [P].
- **Rasgo a 150 px:** el danzante de blanco con máscara negra de malla, cargando la figura de un toro.
- **Fuentes:** Andina 2015 y 2019.

#### Wayra (= Siqlla, "Doctorcitos")
- **Qué representa:** una burla de los "doctores abogados" y de las autoridades que administran "in-justicia" [V: PUCP RSU 2011].
  - Para El Búho, nació parodiando a los jueces de paz coloniales, que eran hacendados [P: El Búho 2025].
  - *Wayra* significa "viento": son "puro aire, puro hablar" [P: El Búho].
  - **Personajes:** el **Varayoq** (alcalde indio) y un **policía** que obedece a los doctores [V: PUCP RSU]. Andina agrega al fiscal jefe, cinco vocales, Alcalde Qero, Alcalde Qheswa y la chola [P].
- **Máscara:** **narices grandes** [P: El Búho].
  - La descripción de Arguedas (1943) habla de los Siqllas de **Sicuani**, no de Paucartambo: caras "barbudas", "amoratadas", de nariz larga o corta.
- **Traje:**
  - **Sombrero de copa o tongo negro**, levita.
  - **Guantes blancos**, zapatos negros [P: Andina; V: PUCP].
  - En la solapa, una **tarjeta de presentación con nombres de doble sentido** [V: PUCP RSU].
- **Lleva en la mano:** **libros enormes**, los códigos, que en Andina se llaman "qaracho", y un **látigo** [V/P].
- **Rasgo a 150 px:** la chistera negra, los guantes blancos y un librote abierto.
- **Fuentes:** PUCP RSU 2011, *Siqlla o Wayra: "Los Doctorcitos"*; El Búho 2025; Andina 2015 y 2019.

#### Panaderos
- **Qué representa:** el oficio de hacer pan en horno de leña, en clave satírica [P: Andina 2015 y 2019].
- **Personajes:** el panadero anciano, dueño del horno; la dama panadera; los ayudantes (taqllaq, wachuq, qhaquq, yanapaq); y un maqt'a que carga canastas de pan [P: Andina 2019].
- **Máscara:** de **yeso, de expresión satírica** [P: Andina 2015].
- **Traje:** **gorro blanco y mandil blanco** para todos [P].
- **Lleva en la mano:**
  - El jefe lleva una **pala de horno enorme**.
  - Los demás llevan **escobas, bateas para amasar, bancas** y **bolsas de harina o afrecho**, con las que golpean a los transeúntes [P: Andina 2015].
- **Rasgo a 150 px:** el gorro blanco de panadero y la pala larga de horno.
- **Fuentes:** Andina 2015 y 2019.

#### Maqt'a (Maqtas)
- **Qué representa:** al **joven campesino bufón**, que anima a la gente durante toda la fiesta [V: IRA-PUCP].
  - Viene de los "maqtillos", que **cuidaban el orden** e impedían que el alcohol arruinara la fiesta [P: El Búho 2025].
  - Hoy hacen sátira de lo que pasó en el año. Su entrada a la plaza marca el inicio popular de la fiesta [P: El Búho].
- **Máscara:** de **pasta policromada o yeso, alegre** [V/P].
  - En la foto: **cara rosada**, ojos azul turquesa, **fosas nasales caladas**, cejas grises y una sonrisa ancha [F: IRA-PUCP].
- **Traje:**
  - **Chullo** vistoso y chaleco multicolor.
  - Camisa blanca.
  - **Pantalón negro de bayeta a la rodilla**.
  - Polainas y ojotas [V: IRA-PUCP; P: Andina].
  - Antes se bordaba con lana y llevaba **piñi** (mostacilla) blanco. Hoy usa abalorios importados [V: ARIS 2025].
- **Lleva en la mano:** un **látigo de soguilla de lana** y una **ch'uspa** [P: Andina].
- **Rasgo a 150 px:** el chullo de colores, el pantalón negro corto y el látigo de lana.
- **Fuentes:** IRA-PUCP; ARIS 2025; Andina 2015 y 2019; El Búho 2025.

#### Ch'unchachas
- **Qué representa:** a las **mujeres del valle de Qosñipata** que subían a venerar a la Virgen [P: Andina 2019].
  - Es la **única comparsa solo de mujeres**: doce parejas, más una mascota y un kusillu [P: Andina 2015 y 2019].
  - Es de las danzas más jóvenes [P].
- **Máscara:** ninguna fuente la menciona [NV].
- **Traje:**
  - **Corona de amazona con cabellera**.
  - **Pechera con la imagen de la Virgen** [P].
- **Lleva en la mano:** **dos ch'uspas con wayruros** y una chonta [P: Andina 2015].
- **Rasgo a 150 px:** la corona con cabellera y la pechera con la Virgen bordada.
- **Fuentes:** Andina 2015 y 2019.

#### Danzaq
- **Qué representa:** el galán seductor. También le dicen "Tusuq" [D]. No hay fuente académica [NV].
  - No lo confundas con el danzaq de tijeras de Ayacucho [NV].
- **Máscara:** en la foto de ARIS, **cara clara de mejillas rosadas con piocha oscura** [F: ARIS 2025, foto 1a].
- **Traje:** en la misma foto se ven **coronas altas tipo mitra**, muy bordadas, con lentejuelas, flecos y **penachos de plumas**, y capas bordadas de mucho colorido [F].
- **Lleva en la mano:** [NV].
- **Rasgo a 150 px:** la corona alta bordada con plumero encima.
- **Fuentes:** ARIS 2025 (foto); Inkayni (blog) [D].

#### Negrillo
- **Qué representa:** según un blog, jóvenes que representan la **esperanza de librarse de la esclavitud** [D]. No hay fuente académica [NV].
- **Máscara, traje y mano:** [NV].
- **Fuentes:** solo un blog [D]. **No la dibujes sin documentarla primero.**

#### Misti Qanchi (Mistiqanchi)
- **Qué representa:** trabajo del campo y agradecimiento a la Pachamama, con pasos juguetones [D] [NV].
  - El nombre parece unir *misti* ("mestizo") y *Qanchi* (la etnia y provincia de Canchis), pero esa lectura es mía [NV].
- **Máscara, traje y mano:** [NV].
- **Fuentes:** RVM 084-2018 (solo el nombre); blog [D].

#### Pawqartampu (Paucartampus)
- **Qué representa:** una danza típica local de faenas agrícolas [D] [NV].
- **Máscara:** en la foto de ARIS, **cara clara con lunar y sonrisa**, bajo un sombrero o montera con lentejuelas [F: ARIS 2025, foto 1b].
- **Traje y mano:** [NV].
- **Fuentes:** RVM 084-2018 (nombre); ARIS 2025 (foto); blog [D].

---

### 3. Fuentes que abrí y leí

| Autor / institución | Título | Año | URL | Qué saqué de ahí |
|---|---|---|---|---|
| Ministerio de Cultura, Viceministro L. F. Villacorta | **R.V.M. N.º 084-2018-VMPCIC-MC**, *El Peruano* | 2018 | https://busquedas.elperuano.pe/dispositivo/NL/1660804-1 | La lista oficial de 19 danzas. Las técnicas de máscara: malla metálica fina, papel maché, yeso, paño de sombrero, waq'ollo tejido (lana blanca, roja y negra) y tallado en madera (Tocra). La declaratoria de la fiesta en 2006. Los mascareros Calderón, Follana, Rojas, Villasante y Vargas, y los hermanos Abraham y Santiago Rojas Álvarez. |
| Carlos Tello Barreda | «Siendo qhari: (Re)creando la masculinidad andina a través de la danza», *Lucero* 25(1), UC Berkeley | 2020 | https://escholarship.org/uc/item/4qg9074w | Las 19 comparsas y las fechas del 15 al 18. Del Qhapaq Qolla: qué representa (hombre y llama), el waq'ollo, la cruz bordada del caporal, la vara y el chicote wichu wichu, la Imilla con pañoleta negra, los uña qollas, los llameros y la llama viva, y que solo dos danzas le cantan a la Virgen. |
| Museo de Artes y Tradiciones Populares «Luis Repetto Málaga», Instituto Riva-Agüero, PUCP (G. Mellado y C. Mendoza) | *Cuadernos del Museo 3: Máscaras e indumentaria* | 2026 (PDF subido en feb. 2026) | https://ira.pucp.edu.pe/wp-content/uploads/2026/02/CUADERNOS-DEL-MUSEO-3-MASCARAS-E-INDUMENTARIA.pdf | Fichas y fotos de las máscaras de Saqra, Majeño/a, Awqa chileno, Qapaq negro y Maqta, todas de pasta policromada. Los Saqras en techos y balcones. Las cadenas y la devoción del Qhapaq Negro. La ropa de montar y las botellas del Majeño. Una máscara de Saqra de Nemesio Villasante. |
| Paula Martínez-Sagredo y Christian Pino-Vergara | «Primer Encuentro Internacional de artistas de la máscara. Paucartambo», *Arte, Individuo y Sociedad* 37(1): 243-247 | 2025 | https://revistas.ucm.es/index.php/ARIS/article/view/99074 | Entrevista al mascarero Yuri Ordóñez. La técnica pasó de yeso puro a cartapesta con yeso y luego a paño con yeso. Los rasgos fijos: la nariz del machu y las lágrimas blancas del caporal del Qhapaq Negro. Los cambios en el bordado de los maqt'as. El aqarapi (granizada) en la montera qolla. K'achampa como guerreros incas. Fotos del danzaq y del paucartampus. *Ojo:* el artículo llama "patrimonio de la UNESCO" a la Ley 31642, pero esa ley solo declara de interés nacional la postulación. |
| PUCP, Responsabilidad Social Universitaria, Semana RSU-Derecho | *Siqlla o Wayra: «Los Doctorcitos»* | 2011 | https://textos.pucp.edu.pe/textos/descargar/1330 | Que en Paucartambo la danza se llama Wayra o wayralevas. La tarjeta en la solapa, el Varayoq y el policía. Una cita de Arguedas (1943) sobre Sicuani. |
| Ohio State University, colección Kawsay Ukhunchay | *Festival Traditions* | s. f. (fotos de 2019) | https://u.osu.edu/aaac/collection-library/festival-page | Las fichas de máscara más detalladas: Qhapaq Ch'unchu (malla, ojos azules, lunar, moneda), el machu de la Contradanza (lunar, bigote de cola de caballo, dientes de oro), Chukchu (blanca o amarilla; doctor, enfermeras y enfermos) y Qhapaq Negro. |
| Andina (agencia estatal) | «Danzas y comparsas en honor de la Virgen del Carmen de Paucartambo» | 15/07/2015 | https://andina.pe/agencia/noticia-danzas-y-comparsas-honor-de-virgen-del-carmen-paucartambo-565603.aspx | 15 danzas con traje y objetos. Es la fuente principal para Qoyacha, K'achampa, Panaderos, Waka Waka, Chukchu, Ch'unchu, Qhapaq Negro (gorro y batón celestes) y la vicuña disecada del Qolla. |
| Andina | «Virgen de Paucartambo: con estas danzas rinden homenaje a la "Mamacha del Carmen"» | 10/07/2019 | https://andina.pe/ingles/noticia-virgen-paucartambo-estas-danzas-rinden-homenaje-a-mamacha-del-carmen-758250.aspx | Los personajes del Ch'unchu (rey, kusillu), la "chaska macho" del Qolla, los personajes de Panaderos, la pechera de las Ch'unchachas y el "negrillo" como paso de baile. |
| Andina | «Conocimientos y técnicas de máscaras de Paucartambo son Patrimonio Cultural de la Nación» | 2018 | https://andina.pe/ingles/noticia-conocimientos-y-tecnicas-mascaras-paucartambo-son-patrimonio-cultural-de-nacion-714036.aspx | Las herramientas de cada técnica (soplete y tarugos para la malla; croché para el waq'ollo). Confirma la lista de 19. |
| Roger Chaucca Mancco | *Los Pablitos de Paucartambo* (tesis de Antropología, UNSAAC) | 2018 | https://hdl.handle.net/20.500.12918/3606 | Leí la ficha y el resumen. Los Pablitos/ukukus son de Qoyllur Rit'i, no de la Mamacha Carmen. |
| Smithsonian Folklife Festival | *Masquerade Dance*; E. Hough, «Keeping Rhythm and Tradition…»; «La Fiesta de la Virgen del Carmen de Paucartambo» | 2015 | https://festival.si.edu/2015/peru/performing-and-visual-arts/masquerade-dance/smithsonian · https://festival.si.edu/blog/2015/keeping-rhythm-and-tradition-for-the-fiesta-de-la-virgen-del-carmen/ | Las máscaras de alambre y tela o de papel maché, la nariz del machu, el bordado a mano y el sentido devocional según José Venero. Da "13 grupos". |
| J. V. Salcedo, *La República* | «La fe hecha danza» | 17/07/2019 | https://larepublica.pe/sociedad/2019/07/17/la-fe-hecha-danza | Habla de 20 comparsas. Que los Saqras no miran a la Virgen a los ojos. Que el Majeño era la danza de los hacendados. |
| *El Búho* | «Paucartambo no es solo fe: también es sátira y memoria» | 20/07/2025 | https://elbuho.pe/2025/07/paucartambo-no-es-solo-fe-tambien-es-satira-y-memoria-fotos/ | El significado de Wayra ("viento") y el origen de los Maqt'as como guardianes del orden. |
| Congreso del Perú, Galería de Arte | «Santiago Rojas Álvarez» | s. f. | https://www3.congreso.gob.pe/Docs/sites/webs/galeriadearte/expositores/rojas-alvarez.htm | Mascarero nacido en Paucartambo en 1918. Antes, cada danzante hacía su propia máscara. |
| MAPI, Montevideo | *The Other Faces of Paucartambo* | s. f. | https://mapi.uy/exposiciones/the-other-faces-of-paucartambo/?lang=en | Habla de 19 grupos y de máscaras de yeso, cartón, lana y metal. La máscara como "cuerpo ritual". |
| Inkayni Peru Tours (blog turístico) [D] | «Danzas que acompañan a la Virgen del Carmen en Paucartambo» | s. f. | https://www.inkayniperutours.com/blog/es/danzas-de-paucartambo | Es lo único que encontré sobre Danzaq, Negrillo, Misti Qanchi y Pawqartampu. Confianza baja. |

**No las pude abrir, así que no las cito como leídas:**
- **Gisela Cánepa Koch, «Danza, identidad y modernidad en los Andes: las danzas en la tierra de la Virgen del Carmen en Paucartambo»**, *Anthropologica* 11 (1993/94), revistas.pucp.edu.pe. Lo bloquea un anti-bots.
- **Gisela Cánepa Koch, *Máscara, transformación e identidad en los Andes*** (PUCP, 1998; tesis de 1991). Tampoco la pude abrir.
- Las demás descargas de repositorio.pucp.edu.pe, incluida la tesis sobre la **Qoyacha**.
- La tesis de la ENSF José María Arguedas (2024), *Cuerpos ritualizados en la danza Qhapaq Qolla de Paucartambo*. El servidor no respondió.
- El *Plan de Salvaguardia de la Mamacha Carmen*, en CRESPIAL. Error 403.
- El artículo de *Aisthesis* (UC Chile). Error 403.
- Zoila Mendoza, *Al son de la danza* (2001). No lo consulté. Solo sé por Tello que trata el Qhapaq Qolla de San Jerónimo.
- Las fichas del Museo de la Máscara de Paucartambo y de *maskmuseum.org*. Ilegibles para mi herramienta.
- **UNESCO:** no encontré prueba de que la fiesta esté inscrita. La postulación es de interés nacional por la Ley 31642 (2022).

---

### 4. Cómo representarlas con respeto

**El marco:** cada danza es **devoción a la Virgen**, no un disfraz. Los danzantes aceptaron salir en el Smithsonian solo después de debatir si se vería como "espectáculo". Dibuja **personas que bailan una promesa**: la máscara como **objeto de arte que se pone y se quita**, con el filo, las amarras y el pañuelo de la nuca a la vista.

**Lo que hay que evitar en general:**
- **No exagerar más de lo que ya exagera la máscara.** La sátira es de los paucartambinos contra el poder: el machu español, el doctorcito, el soldado chileno. Si exageras, que sea siempre hacia el poderoso, nunca hacia el subalterno.
- Nada de "diablitos" de caricatura en los Saqras. Son máscaras de autor (Villasante, Rojas, Ordóñez), con cuernos de cabra, escamas y colmillos tallados.
- No mezclar con otras fiestas: nada de diablada de Puno, ni ukukus de Qoyllur Rit'i, ni danza de tijeras.

**Qhapaq Negro, con cuidado especial:**
- La máscara tradicional (negra brillante, ojos claros, boca roja con dientes) puede leerse como estereotipo racial si se dibuja como si fuera una cara.
- Recomendación (mía, no de las fuentes):
  - Dibuja **la máscara como pieza de museo o en la mano del danzante**, no como el rostro de una persona.
  - Pon el peso en lo que dicen las fuentes: las **cadenas**, las **lágrimas blancas del caporal**, el **batón celeste** y el **paso lento de devoción y memoria del dolor**.
  - Mejor en planos de espalda o de perfil, con el pañolón y los roscones, o en un grupo en procesión.
  - Nunca dibujes labios o rasgos fuera de la máscara.

**Los Ch'unchu y las Ch'unchachas:**
- "Ch'unchu" viene de una palabra quechua despectiva para los pueblos amazónicos (Wikipedia, *Ch'unchu (dance)*).
- Evita "salvaje" o "hombre de la selva" como rótulo, aunque alguna fuente cusqueña lo use.
- Presenta a los Ch'unchu como **guerreros de Kosñipata y guardianes de la Virgen**, y a las Ch'unchachas como **mujeres de Qosñipata que vienen a venerarla**.
- La máscara de malla con **ojos azules y monedita** muestra que es un personaje ritual, no un retrato étnico.

**Chukchu:** muestra la enfermedad como memoria del trabajo forzado en las haciendas y el caucho, no como chiste del enfermo.

**Técnica gráfica local:**
- **Malla de alambre fina pintada.** Se golpea sobre un molde de yeso, se ribetea con lámina metálica y se pinta al óleo o esmalte. Para dibujarla:
  - Usa una **trama fina de puntos o cruzada** sobre la cara.
  - Ojos y labios en color plano.
  - Una **línea roja fina en el párpado**, como en el Qhapaq Ch'unchu.
- **Yeso, pasta policromada o papel maché.** Superficie brillante y barnizada, con **brillos especulares blancos**, colores saturados de esmalte, ojos de vidrio y filetes dorados.
- **Waq'ollo de lana.** Textura de **punto tejido** blanco con bordado rojo y negro, y una cruz en la frente del caporal.
- **Bordado de los trajes.** Hilo de oro y plata, **lentejuelas, mostacilla (piñi), abalorios, pedrería y espejos**:
  - En la Contradanza (coraza y pantalón).
  - En el batón del Qhapaq Negro.
  - En las coronas del Danzaq.
  - En las monteras.
  - Dibújalo con **puntos y lentejuelas en relieve** sobre fondos lisos de terciopelo: granate, celeste, verde o negro.
- **Paleta:**
  - Celeste y azul para el Qhapaq Negro.
  - Blanco para K'achampa, Chukchu y Panaderos.
  - Multicolor de plumas para el Ch'unchu.
  - Rojo y multicolor para Saqra y Contradanza.
  - Pardo y cuero para el Majeño.
  - Negro para el Wayra.

---

### 5. Resumen: la lista y el rasgo clave de cada danza

1. **Qhapaq Ch'unchu:** disco de plumas, máscara de malla clara con ojos azules, lanza de chonta.
2. **Qhapaq Qolla:** waq'ollo blanco tejido, montera con aqarapi, llama "chaska macho".
3. **Qhapaq Negro:** batón celeste, cadenas, lágrimas blancas del caporal.
4. **Saqra:** máscara roja con cuernos, peluca multicolor, sobre techos y balcones.
5. **Contradanza:** nariz larguísima del machu, bigote de crin, coraza bordada.
6. **Qoyacha y Majeño:** montera con cintas de las solteras; arriero con sombrero de paja, cuero, espuelas y botella.
7. **K'achampa y Awqa chileno:** guerrero inca de blanco con waraka; soldado de bigote rubio rizado y polainas.
8. **Chukchu y Waka Waka:** de blanco con cara amarilla de enfermo; toro de blanco con máscara negra de malla y figura de toro.
9. **Wayra (Siqlla):** chistera, guantes blancos, librote de leyes, látigo.
10. **Panaderos y Maqt'a:** gorro y mandil blancos con pala de horno; bufón de chullo con látigo de lana y pantalón negro corto.
11. **Ch'unchachas y Danzaq:** corona de amazona con pechera de la Virgen; corona alta bordada con plumero.
12. **Negrillo, Misti Qanchi y Pawqartampu:** sin documentación visual fiable. Hay que investigar en campo o en el Plan de Salvaguardia antes de dibujarlas.

## En pausa (17 dic 2026)

El proyecto queda en standby: ninguna ejecución pasó la revisión de la usuaria. Lo que se probó, para no repetirlo:

- **Primera vuelta** (88b901d): 15 santos y 15 danzas dibujados en vector, con recursos. Se leen como «monigotes».
- **Segunda vuelta** (00badc3): tres pilotos rehechos (Belén, Qhapaq Qolla, Qhapaq Ch’unchu) con más detalle de talla, brocateado, malla y tejido. «No me gusta del todo».
- **POC de estilos** (471e511, `plantillas/poc-estilos/`): pixel art a 0,625 mm, papel recortado con calados y flat de motion graphics, con el Ch’unchu y el Qolla. Gusta la abstracción, no la ejecución; ninguno pasa.
- Quedó redactado un prompt para que otro modelo genere una tabla de personajes (5 × 3) a partir de la investigación de Paucartambo. Si se retoma, quizá convenga partir de imágenes así y no dibujar a mano en código.

Antes de mergear algo de esta rama: quitar `plantillas/poc-estilos/`, porque se ve en la app con el estilo «POC».
