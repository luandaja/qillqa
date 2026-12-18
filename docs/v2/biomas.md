# Biomas del Perú para las rutas

Quince paisajes para un lugar que no tiene dibujo propio. Viven en `plantillas/coleccion/_orilla.ts` y sus plantas y animales en
`_flora.ts`. Todos salen de una sola plantilla, `col-ruta-viaje`, que se configura.

## Una plantilla, muchas opciones

`_viaje.ts` arma la pieza con lo elegido y `AJUSTES` es la lista de opciones: de ahí salen el panel «Viaje» del editor, el buscador
(«lluvia», «puna») y lo que lee un agente. Lo elegido se guarda en la pieza (`Design.ajustes`) y `configurar` la rehace comparando con
lo que traía la plantilla: textos, letra, colores, fotos y lo agregado se quedan. Si una versión no lleva foto o nombre, los que puso la
persona quedan guardados sin verse y vuelven.

- **Paisaje**, `_orilla.ts`. **Clima y hora**, `_clima.ts`: cada clima tiene su cielo, lo que va detrás, lo que cae y cómo tiñe el suelo.
  Sobre una foto va poco, para no taparla.
- **Camino**, `_pista.ts`: pista, trocha, tren o camino inca, de 7 mm (el de siempre), 10 o 4. Todos cruzan a 16,5 mm del centro
  (`CRUCE`), así que calzan entre sí. Va pegado al borde: queda libre para la foto un cuadro de unos 35 mm.
- **Letrero**: letra grande, tablero verde de carretera o flecha verde. Va pieza por pieza, y un botón lo pasa a las demás. El dibujo sale de
  `_letrero.ts`, que también usan `col-letrero` (cuadrado y redondo) y `col-letrero-stk`: el letrero solo, sin camino.
- **Punto de la parada**: con o sin él, en toda la ruta.
- **Sin paisaje**: `ninguno` deja la foto (o un color) y el camino. «Tu foto y la pista» (`col-ruta-foto`) es eso mismo, suelto.
- **Un dato**: en vez del nombre o la foto, algo del viaje en grande («9 °C, al amanecer»).
- **Estilo**: a todo color, postal antigua o una tinta.

El camino, el ancho, el punto y el estilo (`todas`) cambian en todas las piezas de la ruta. Estas no calzan con las `col-ruta-…`
de «La ruta que sigue» (`VIA`, en otro sitio del borde): por eso cada familia tiene su colección. `tests/configurar.test.ts` y `serie.test.ts` lo cuidan.

Sumar una opción es agregarla al final de su lista y dibujarla. Una opción publicada no se quita ni cambia de `id`: hay piezas guardadas
con ella.

## Los especiales

Catorce paisajes de un sitio o una cosa en particular: volcán, abra, altiplano, cañón, oasis, líneas de Nazca, Paracas, algarrobos,
catarata y cinco puentes. Son los dibujos de «La ruta que sigue»: cada `col-ruta-….ts` exporta su `paisaje` y `_especiales.ts` lo acomoda a
este camino (baja `CRUCE - 9`, y lo muy alto se aplasta para no tocar las letras). Se corrige en un solo sitio y cambia en las dos partes.

- Un **puente** es el camino mismo si va de lado a lado, también con rieles o en otro ancho. Si el camino dobla, cruza al fondo.
- `foto` es lo que queda de cada uno al pie de una foto, y `campo`, lo que va adelante si el camino no pasa por abajo.
- Las plantillas originales llevan `dentro: 'col-ruta-viaje'`: no salen sueltas en el catálogo, pero siguen en su colección, en lo guardado y
  en los enlaces. Sin esa línea vuelven a salir.

## Los túneles

Un túnel no es un paisaje: es una opción aparte (`tunel`, en `_tunel.ts`) que va sobre cualquiera. Hay tres bocas: en la roca, de piedra y de
concreto. Si el camino va de costado, atraviesa el cerro; si baja, entra por una boca de frente y reaparece detrás. De abajo a la derecha no
hay, porque el camino apenas corta la esquina, y en los puentes tampoco (`si` esconde la opción). Donde hay túnel no va el punto de la parada.

El cerro es del lugar: `ROCAS` dice de qué color es la roca, qué lo cubre (nieve, guano, pasto o monte) y qué planta crece en sus hombros. Un
paisaje nuevo lleva túnel si se le pone su entrada ahí.

| Túnel real | Dónde | Qué se tomó de él |
|---|---|---|
| [Punta Olímpica](https://en.wikipedia.org/wiki/Tunnel_Punta_Olimpica), Áncash | unos 4700 m, Cordillera Blanca | Roca gris oscura con nieve y aro amarillo en la boca, vistos en [fotos de Commons](https://commons.wikimedia.org/w/index.php?search=Punta+Olimpica+tunnel&title=Special:MediaSearch&type=image): `nevado` y `abra` |
| [Kahuish](https://dangerousroads.org/south-america/peru/3381-tunel-de-kahuish.html), Áncash | 4516 m | Pampa alta sin árboles: `puna`, `laguna` |
| [Galera](https://en.wikipedia.org/wiki/Galera_railway_station), Junín y Lima | unos 4780 m | Túnel de tren en la puna: va con el camino «tren» |
| [Cañón del Pato](https://en.wikipedia.org/wiki/Ca%C3%B1%C3%B3n_del_Pato), Áncash | valle seco del Santa | 35 túneles de un carril; roca clara y pelada, en una [foto de Commons](https://commons.wikimedia.org/w/index.php?search=Ca%C3%B1on+del+Pato&title=Special:MediaSearch&type=image): `cactus` y la boca «en la roca» |
| [Carpish](http://proyectos.inei.gob.pe/web/biblioineipub/bancopub/Est/Lib0271/Cap-07.HTM), Huánuco | [unos 2700 m](http://consultasenlinea.mincetur.gob.pe/fichaInventario/index.aspx?cod_Ficha=2657) | De concreto, donde el matorral seco pasa de golpe a bosque nublado: `nubes` |
| [Yanango](https://comunicaciones.congreso.gob.pe/?p=313590), Junín, y [Ollachea](https://energiminas.com/2024/09/13/culminaron-los-trabajos-de-las-obras-civiles-del-tunel-ollachea-en-puno), Puno | bajada a la selva | Que hay túneles de carretera ahí: `selva` |
| [La Herradura](https://www.acreditacionfic.uni.edu.pe/files/TunelHerradura.pdf), Lima | nivel del mar, Morro Solar | Que hay un túnel en un cerro de la costa: `costa` |

De los demás (manglar, totoral, selva baja, bosque seco, lomas…) no se encontró un túnel conocido: su cerro se armó con lo que crece en ese
bioma. El color de la roca, salvo en los de las fotos, es interpretación.

## Qué hay en cada uno

| id | Dónde | Qué se dibuja |
|---|---|---|
| `costa` | Desierto costero | Mar frío, isla guanera, dunas, tillandsias, pelícano |
| `lomas` | 100–1000 m, solo con neblina de invierno | Amancaes (*Ismene amancaes*), hierba, rocas |
| `cactus` | Valles secos de la costa, hasta unos 2400 m | *Neoraimondia* (columnas desde el suelo), *Espostoa* (lanuda, con franja parda), *Melocactus* |
| `seco` | Piura, Tumbes, Lambayeque | Ceibo (*Ceiba trischistandra*, tronco verde e hinchado), algarrobo |
| `manglar` | Tumbes y Piura | Mangle rojo con raíces en arco, neumatóforos |
| `andenes` | Sierra, 2500–3800 m | Andenes con muro de piedra, maguey con quiote, cantuta, retama |
| `valle` | Valles quechuas, como Tarma | Chacras de flores, molle, retama, maguey |
| `quenual` | Bosque relicto altoandino | Queñual (*Polylepis*): troncos rojizos y torcidos, corteza en láminas |
| `puna` | Más de 3800 m | Ichu, vicuñas, puya de Raimondi |
| `laguna` | Bofedal y lagunas altas | Cojines verdes con pozas, parihuanas |
| `nevado` | Más de 4500 m | Nevados, morrena, pedregal |
| `totoral` | Titicaca | Totora, balsa |
| `nubes` | Yunga, neblina todo el año | Helecho arbóreo, gallito de las rocas (tunki), bromelias, orquídeas |
| `selva` | Selva alta | Cetico, heliconia, palmeras, río con piedras |
| `aguajal` | Selva baja | Aguaje (*Mauritia flexuosa*), cocha con victoria amazónica |

Lo que **no** se dibuja: saguaros (el cactus con brazos es de Sonora) ni frailejones (no se confirmó que crezcan en el Perú).

## Fuentes

- MINAM, [Mapa Nacional de Ecosistemas](https://sinia.minam.gob.pe/mapas/mapa-nacional-ecosistemas-peru) y su
  [memoria descriptiva](https://sinia.minam.gob.pe/sites/default/files/sinia/archivos/public/docs/memoria_mapa_ecosistemas.pdf): qué
  ecosistemas hay, a qué altura y con qué plantas.
- Cactáceas del cerro Umarcata, valle del Chillón, camino a Canta: [estudio 1](https://www.redalyc.org/pdf/341/34132815012.pdf) y
  [estudio 2](https://www.redalyc.org/pdf/341/34130201.pdf).
- Oxapampa: [expedición por Yanachaga-Chemillén](https://es.mongabay.com/2023/09/expedicion-virtual-por-yanachaga-chemillen-peru/), Mongabay.
- Tarma: [el valle de las flores](https://elperuano.pe/noticia/85777-junin-conoce-tarma-y-su-colorido-valle-de-flores), El Peruano.
- Pozuzo y Prusia: [reportaje de Andina](https://andina.pe/agencia/noticia-pozuzo-edenico-pueblo-colonos-alemanes-la-selva-central-754856.aspx).
- La forma de cada planta se miró en fotos de Wikimedia Commons, por especie. Ningún dibujo calca una foto.

Los kilómetros y las alturas de muestra son aproximados y se editan.

## Sumar un bioma

Una entrada en `BIOMAS` (`_orilla.ts`) y su nombre en «Paisaje», en `AJUSTES` (`_viaje.ts`). Antes, buscar qué crece ahí. Un color nuevo
va en `PROPIOS_FLORA`.
