# Biomas del Perú para las rutas

Quince paisajes para un lugar que no tiene dibujo propio. Viven en `plantillas/coleccion/_orilla.ts` y sus plantas y animales en
`_flora.ts`. Cada uno sale de dos formas: `col-ruta-foto-<id>` (la foto de la persona) y `col-ruta-parada-<id>` (el nombre del
lugar, los kilómetros y la altura).

## La pista

`VIA_FINA`, en `_coleccion.ts`: 4 mm de ancho, a 16,5 mm del centro. Va pegada al borde de abajo y al de la derecha, así que en los
seis recorridos queda libre un cuadro de 36 mm para la foto; con la pista ancha (`VIA`, 10 mm) tapaba más de un tercio. Las dos
familias no calzan entre sí: por eso cada una tiene su colección. Una prueba (`serie.test.ts`) cuida las dos cosas.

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

Una entrada en `BIOMAS` (`_orilla.ts`), dos archivos de una línea (`col-ruta-foto-<id>.ts` y `col-ruta-parada-<id>.ts`) y su nombre
en `BIOMAS` de `colecciones/series.ts`. Antes, buscar qué crece ahí. Un color nuevo va en `PROPIOS_FLORA`.
