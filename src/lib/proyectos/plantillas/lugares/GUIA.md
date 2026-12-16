# Cómo se ilustra un lugar

Cada lugar tiene cuatro piezas: **turismo, gastronomía, flora y fauna**. Las cuatro comparten un **lenguaje gráfico que nace en ese lugar** (un tejido, una cerámica, un relieve) y que ningún otro lugar repite. Modelos a mirar antes de empezar: `lug-cusco-*` (`_telar.ts`) y `lug-nazca-*` (`_pampa.ts`).

## Lo que no va
- Formas básicas pegadas (círculo + triángulo + rectángulo), clip-art, soles con rayos, cartel de viaje, apilados, papel recortado.
- Grabado, linóleo o rayado de sombra. Si la técnica del lugar es incisa, se traduce a masas de color y contorno, no a achurado.
- Un dibujo «normal» con un borde étnico alrededor. La técnica decide **cómo se construye** la figura: cuadrícula de hilos, línea continua, pincel de engobe, bloque de piedra.
- Brillo de ícono de app: reflejos blancos, volumen inflado, muslo con hueso de caricatura, sombra gruesa de sticker.
- Parecerse a otro arte por descuido (un ave chavín que parece haida, un cerro andino que parece alpino).
- Logos, marcas, personajes, y copiar la pieza de un artesano o artista. Se toman las reglas de la técnica; el dibujo es propio.
- Motivos inventados con nombre de símbolo. Si la fuente no dice qué significa, no se afirma.

## El orden
1. **Fuentes.** Una tesis, artículo, catálogo de museo o libro sobre la técnica y sus símbolos. Se cita solo lo que se abrió y se leyó. Si no se encuentra, se dice.
2. **Mirar fotos** de piezas reales y del animal, la planta, el plato y el edificio. Contar: dedos, pétalos, ventanas, torres, patas. Lo que no se pudo confirmar se anota.
3. **Escribir las reglas** del lenguaje al inicio de su ayudante `_<lenguaje>.ts`: cómo es la línea, qué colores hay (de qué pigmento), cómo se llena el fondo, cómo se hace un ojo.
4. **Dibujar**, mirar en grande y a 150 px, y corregir. Dos vueltas como mínimo.

## Revisión antes de entregar
- **Tangentes:** nada roza el borde, ni una figura a otra, ni la letra al dibujo. O se pisa claramente o hay aire.
- **Margen:** lo que importa, dentro de ±22 mm (el corte está en ±25, con esquinas muy redondas: en la esquina, menos). El fondo sangra hasta ±28.
- **Silueta:** se reconoce a 150 px sin leer el nombre.
- **Anatomía y arquitectura:** completas y contadas; nada flota, nada se une donde no debe.
- **Paleta:** cinco a ocho colores, todos del material.
- **Composición:** las cuatro se ven de la misma familia pero no son la misma plantilla con otra figura.
- **Nombre del lugar** dibujado con la misma técnica, legible; es parte del dibujo.

## Reglas del código
- Un archivo por pieza: `lug-<lugar>-<tema>.ts`, con `satisfies Template`, `style: 'Lugares'`, `occasion: 'Lugares del Perú'`, `fits: ['square']`. Ayudantes: `_*.ts`.
- Trazos centrados en el origen (±28 en la caja de 56 × 56 de `capa` y `trazo`).
- Hasta 45 capas (el máximo absoluto es 60); cada `d`, menos de 8000 letras; nombres de capa únicos y en español; la pieza, ≤ 35 KB en JSON.
- Sin tipografía: todo son trazos. Sin `opacity` ni degradados para fingir volumen.
