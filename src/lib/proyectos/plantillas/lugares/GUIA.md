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

## Que encajen como rompecabezas

Las piezas de una ciudad se arman en un cuadro, en la refri o donde sea, en cualquier orden y mezcladas con fotos. Por eso cada set tiene una función `union()` en su ayudante (`_kotosh`, `_cursivo`, `_mate` son el modelo) y todas las piezas la llevan igual, justo antes del rótulo:

- un zócalo de y = 12,4 para abajo, con un motivo de la técnica local cuyo paso divide 50 mm;
- el nombre de la ciudad en el zócalo (capa `NOMBRE`), siempre a la misma altura y del mismo tamaño, y escondida en el mismo sitio una franja con otro motivo del lugar (capas `FRANJA`). La persona decide en el editor si el nombre va en todas o en una sola (`proyectos/rotulo`);
- medio motivo en x = ±25 y otro en y = ±25, centrado y de menos de 14 mm de ancho, que se completan con la pieza vecina. Las dos mitades salen del mismo trazo corrido 50 mm. Arriba, entre x = ±8, el dibujo y el rótulo dejan libre hasta y = −22.

Además de los cuatro dibujos, cada ciudad lleva:

- `lug-<ciudad>-foto` y sus mitades `-izquierda`, `-derecha`, `-arriba` y `-abajo`: la foto con un marco de la técnica local (`conFoto`, `_marco`). Solo hay molde de 50 × 50, así que una foto horizontal o vertical son dos imanes con una sola foto partida. Salen sin frase: la capa «Frase» está vacía y se llena en el editor;
- `lug-<ciudad>-titulo`: solo el nombre, en grande, para el centro del cuadro (`titulo`).

El dibujo queda por encima de y = 12 y no choca con los medios motivos. Los cuatro deben verse de una misma mano: la misma familia de fondos, la misma manera de construir (todos escena o todos objeto, no mitad y mitad) y los mismos filos. Se revisa con `pnpm tsx tools/armar.ts id,id/id,id --out ruta.png`, que los pega como en la refri; con `--nombre id`, el nombre queda solo en esa pieza.

### Pasar una ciudad al rompecabezas

1. En su ayudante: `union()`, `conFoto(p: Pieza): Made` y `titulo(): Made`. Los nombres de capa empiezan así: el motivo lateral y el de arriba y abajo llevan «… de unión»; la franja de abajo, `Zócalo…` (una de ellas, `Zócalo`, es el relleno); el nombre, `NOMBRE`; la otra franja, `FRANJA`; el marco, `Marco…`; las letras grandes, `TITULO`. De esos nombres sale el grupo de la unión (`unionOf`, en `rotulo.ts`), que se queda en su sitio cuando se mueve el dibujo.
2. `pnpm -s tsx tools/lugar.ts <ciudad> --crear _ayudante` escribe los seis archivos de la foto y el título.
3. En los cuatro dibujos: fuera la faja y el nombre viejos, `...union()` antes de `...pie(...)`, y el dibujo acomodado encima de y = 12.
4. `pnpm -s tsx tools/lugar.ts <ciudad> a,b,c,d --out carpeta` revisa y pinta tres hojas: los dibujos en grande, el cuadro con el nombre en todas y el cuadro con el título. Se miran las tres.

Lo que ya nos pasó:

- **Las capas se funden.** Los ayudantes juntan en una sola capa lo que tiene el mismo estilo y no se pisa, y se pierde el nombre. El zócalo, el nombre y la franja van en un pintor aparte (`losa(1)`, `pila()`…).
- **Azar y textura.** La unión es idéntica en todas: semilla fija, y lo que cruza un corte es un trazo corrido 50 mm, no dos parecidos. Una textura del zócalo (puntada, veta, losetas) se repite cada 50 mm.
- **El motivo de unión se lee sobre cualquier fondo** de la ciudad: trae su propio filo o su propio campo. Tiene forma clara y tamaño de protagonista chico (unos 9 × 12 mm a los lados); no es un punto ni una rayita.
- **Nada choca con él:** ni el dibujo, ni el rótulo, ni la cantonera. Si el dibujo llegaba hasta el borde, se achica o se corre; no se tapa a medias.
- **La franja sin nombre** se ve tan terminada como la del nombre: un motivo de la técnica, de 5 a 6 mm de alto, con paso que divide 50 mm, centrado para que el corte pase entre dos o por la mitad exacta de uno.
- **El marco** es de la técnica, no un filete genérico: cabe en los 5 mm entre la foto y el corte y se ve completo en las cinco piezas.
- **El título** llena su campo (unos 36 × 27 mm, de y = −18 a y = 11) con las letras del nombre en grande, en uno o dos renglones, partiendo por sílaba si hace falta. Las letras largas no se aprietan ni se pisan. Alrededor, poco adorno y sin chocar con los motivos de unión.
- **Mismo pueblo, misma mano:** un solo color de zócalo en las diez piezas y fondos de una misma familia, que se turnan en el cuadro como un damero.

Un punto especial (un santuario, una parada en la ruta) no es una ciudad: va con una sola pieza, la más propia del sitio, y no lleva unión.

## En redondo

Cada ciudad va también en botón de 58 mm (`_redondo.ts`). No se dibuja de nuevo ni se recorta: sale del cuadrado, armado como una medalla. El dibujo va en una ventana redonda; la franja sin nombre se dobla por el aro; «Qué es» corre por arriba; y el zócalo queda de exergo, con el nombre y el motivo chico de abajo. El motivo de los costados no va, porque aquí nada se une.

- En el archivo de la pieza, `export default enRedondo({ …la plantilla… }, { … })`. Lo de toda la ciudad (color del aro, filo, franja) va en `CIUDAD`; lo de una sola pieza, en el segundo argumento: `k` la achica, `sin` quita capas, `quita` trazos sueltos y `ancho` estira un piso que en el cuadrado llegaba a un marco.
- `pnpm -s tsx tools/redondos.ts <ciudad>,<ciudad> --out ruta.png` las pinta recortadas a lo que se ve. Se mira que el aro no corte una figura por la mitad, que no queden restos de una esquina del cuadrado y que «Qué es» se lea.

## Revisión antes de entregar
- **Tangentes:** nada roza el borde, ni una figura a otra, ni la letra al dibujo. O se pisa claramente o hay aire.
- **Margen:** lo que importa, dentro de ±22 mm (el corte está en ±25, con esquinas muy redondas: en la esquina, menos). El fondo sangra hasta ±28.
- **Silueta:** se reconoce a 150 px sin leer el nombre.
- **Anatomía y arquitectura:** completas y contadas; nada flota, nada se une donde no debe.
- **Paleta:** cinco a ocho colores, todos del material.
- **Composición:** las cuatro se ven de la misma familia pero no son la misma plantilla con otra figura.
- **Nombre del lugar** dibujado con la misma técnica, legible; es parte del dibujo.
- **Qué es**, en chico, **rodeando una esquina de la ilustración**, nunca debajo del nombre: `pie('Laguna Huacachina', color, { … })` de `_pie.ts`, siempre las últimas capas.
  - Primero, suelto sobre fondo liso: se corre o se achica un poco el dibujo para que la esquina quede con unos 4,5 mm de aire desde el corte y sus dos lados libres. Nada toca las letras.
  - Si el dibujo llena la esquina y no se puede abrir, `cantonera`: la esquina entera de un color de la pieza (el de la faja del nombre va bien), con `filo`. No tapa la figura: orejas, alas, puntas, flores enteras.
  - Se elige la esquina (`esquina`) según el dibujo; `corre` lleva el texto hacia un lado y `entra` lo acerca o lo aleja del corte (2,5 a 3,2). No todas las piezas de un lugar tienen que usar la misma.
  - Nombra lo que se ve como lo llama la gente de ahí («Flor de qantu», no «flora»), en 5 a 24 letras, sin afirmar nada que la fuente no diga. Contraste alto.

## Reglas del código
- Un archivo por pieza: `lug-<lugar>-<tema>.ts`, con `satisfies Template`, `style: 'Lugares'`, `occasion: 'Lugares del Perú'`, `fits: ['square']`. Ayudantes: `_*.ts`.
- Trazos centrados en el origen (±28 en la caja de 56 × 56 de `capa` y `trazo`).
- Hasta 48 capas contando el pie (el máximo absoluto es 60); cada `d`, menos de 8000 letras; nombres de capa únicos y en español; la pieza, ≤ 35 KB en JSON.
- Sin tipografía, salvo el pie: lo demás son trazos. Sin `opacity` ni degradados para fingir volumen.
