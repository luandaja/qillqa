# v2: un editor por tipo de producto + Proyectos

Decidido el 14 de diciembre de 2026, después de descartar la «biblioteca de proyectos para descargar». La v2 se queda
con lo que ya funciona en el editor de botones (**eliges producto y medida, y editas**) y lo extiende a otros productos.
Aparte, una sección **Proyectos** reúne todas las plantillas por ocasión.

Maqueta funcionando: artifact *qillqa v2: crear y proyectos* (115 plantillas de 5 equipos de agentes, 36 sets/parejas/grupos, 14 ocasiones).

## Crear: el editor liviano

El botón «Forma y medida» de main pasa a ser **«Producto y medida»**. Al elegir un producto, sus medidas salen
dibujadas a escala con la plantilla puesta (polos de cada talla, gorras, vasos, autos) y, debajo, la guía corta de cómo
hacerlo. El editor solo muestra lo que ese producto necesita.

| Producto | Medidas | Zonas | Técnica (lo que revisa) |
|---|---|---|---|
| Botón / imán | circular 58, 37 y 25 mm; cuadrado 50 | cara | impreso; letra ≥ 2,5 mm; 2 mm de zona segura |
| Polo | S, M, L, XL, Niño 8, Niño 12 | frente, pecho, espalda | vinil textil; ≤ 2 colores; letra ≥ 8 mm; trazo ≥ 1,2 mm; espejo |
| Gorro | gorra adulto, trucker, niño, pescador | frente | vinil textil; 1–2 colores; letra ≥ 6 mm; espejo |
| Tomatodo | tipo Stanley 40 y 30 oz, botella con asa, recto 750 ml | frente, nombre | vinil permanente; ≤ 2 colores; letra ≥ 6 mm |
| Vinil de auto | Geely Coolray, Emgrand, GX3 Pro, Azkarra, Okavango | luneta, esquina derecha e izquierda, maletera, parachoques al centro y a un lado | vinil exterior; 1 color; letra ≥ 25 mm; trazo ≥ 2,5 mm |

- **Imán = botón.** No es otro producto: es el mismo diseño con respaldo plano e imán (opción «Respaldo»).
- **Guía opinada** por producto, medida y zona: material, ajuste de Design Space, dónde va (centímetros desde el cuello,
  la visera o el borde de la luneta), letra mínima y pasos. Medidas con ≈: confirmar con wincha.
- **Revisión en vivo**: letra mínima, colores de vinil, nada fuera del área. También revisa la medida más chica del
  producto, porque la plantilla es la misma para todas.
- **Archivos**: PNG a 300 ppp a tamaño real (con el corte del botón, o en espejo para vinil textil) y SVG.
- En el editor solo aparecen las plantillas del producto y zona que estás editando; las demás viven en Proyectos.

## Proyectos

Todas las plantillas de todos los productos, por secciones de ocasión (San Valentín, Cumpleaños, Navidad, Año Nuevo, Día
del Cusco, Día de la Madre, Día del Padre, Fiestas Patrias, Halloween y Canción Criolla, Graduación, Boda, Baby shower,
Mascotas, Para el auto), con filtro por producto. Además:

- **Sets**: piezas de productos distintos con el mismo arte (botón + imán + polo + tomatodo).
- **Parejas**: piezas que se complementan (mitades que se completan, frases que se responden), no solo románticas.
- **Grupos**: la misma pieza para varias personas con el texto que cambia (la familia, la promo, el team).

Un proyecto abre una ficha con sus piezas, «Editar esta pieza» (abre el editor con su producto, medida, colores y
textos) y **lo que necesitas** (polos por talla y color, vinil por color, botones con o sin imán).

## Plantillas hechas por agentes

Las plantillas las diseñó un equipo de agentes por ocasiones, con una especificación común (`SPEC.md` del prototipo):
un archivo por equipo, una función `draw(d, c, t, K)` que dibuja en mm para cualquier medida de su zona, 2 o 3 paletas
curadas, textos editables que se reacomodan (`K.fit`) y un arnés (`sheet.sh`) que las dibuja en todas las medidas y
revisa las reglas de cada técnica. Inspiración libre: estilos y tradiciones (chicha, textil andino, imprenta antigua,
varsity), dominio público y CC0, íconos abiertos (MIT/ISC) con crédito; nada de marcas, logos ni personajes con derechos.
Fuentes: las mismas OFL del editor de botones.

## Cómo pasa a main

1. Generalizar `ShapeDef` de `src/lib/botones/config.ts` a productos con medidas y zonas rectangulares (lo que hoy es
   `side`/`face` del botón queda como un caso).
2. El menú «Forma y medida» pasa a «Producto y medida», con la guía corta debajo.
3. Las plantillas de main (`templates/<carpeta>/<id>.ts`) ganan `product` y `zone`; las de los agentes se traducen a
   ese formato (capas de texto, formas e imágenes en lugar de SVG libre).
4. Página nueva `/proyectos/` que lee todas las plantillas y los proyectos.
5. Exportar: el PNG para Cricut de main (v1.3) ya resuelve impresos; falta el espejo y el PNG por color para vinil.
