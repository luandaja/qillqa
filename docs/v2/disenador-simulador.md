# v2: diseñador + simulador para la Cricut

> La forma final de la v2 está en [editor y proyectos](editor-y-proyectos.md): un editor liviano por tipo de producto más una sección de Proyectos por ocasión. Este documento queda como estudio del motor y del simulador.

Lo que hoy hace qillqa con los botones (eliges medida, la plantilla se acomoda, imprimes) se generaliza a cualquier
producto que sale de la Maker 5. Ya no se repite ni se estira un diseño cuadrado: **se diseña en N × M mm** y la plantilla
se reacomoda según la proporción. Encima, el simulador muestra el objeto real con las medidas que tú le pongas.

Demo funcionando: artifact *qillqa v2 demo* (simulador, tira de plantillas, prototipos, inventario, panel de agentes y ruta).

## Lo que main ya resuelve (v1.2)

| Pieza de main | Qué hace hoy | En qué se convierte |
|---|---|---|
| `ShapeDef` con `side` (corte) y `face` (lo que se ve) | 25/37/58 mm (corte 35/49/69), cuadrado, corazón (`heartMargin` 6,5) | `Lienzo`: área visible + corte de cualquier producto |
| `family` + `FAMILY_REF` + `build()` | La plantilla se escribe en la medida de referencia y se escala | Escala por el lado corto dentro de cada clase de proporción |
| `fitsOf()` / `legible()` (letra ≥ 2,5 mm) | Saca una plantilla de las medidas donde no se lee | Regla de letra por técnica y distancia, con aviso rojo / ámbar |
| `variants` | Diseño propio para una forma (corazón) | Acomodo propio por clase (columna, franja, panorámico simétrico) |

## Modelo

Cuatro piezas separadas (antes estaban mezcladas en «Superficie» y «Colocación»):

```ts
type Lienzo = { w: number; h: number; forma: '' | 'round' | 'heart' };   // mm; lo que se diseña
type Montaje = {                                // el objeto real, con medidas editables y guardables («Mis objetos»)
  id: string; label: string; mapeo: 'plano' | 'cilindro' | 'tela' | 'perspectiva';
  medidas: Record<string, number>;              // Ø arriba/abajo, alto útil, asa; pecho; largo/ancho/alto/batalla/inclinación
};
type Zona = {                                   // dónde va en el objeto
  id: string; label: string; presets: [w: number, h: number, label?: string][];
  ang?: (m: Montaje) => number;                 // vasos: ángulo desde el asa (frente = asa + 180°)
  region?: string; anchor?: 'center' | 'top' | 'bottom' | 'tl' | 'tr' | 'bl' | 'br'; // autos
  glass?: boolean; sym?: boolean;               // luneta (altura aparente × sen(incl)); envolvente simétrica
};
type Colocacion = { dx: number; dy: number; rot?: number };  // lo que el usuario movió (mm) y giró
type Base = 'auto' | 'ptc' | 'a4' | 'carta' | 'm12' | 'm24' | 'smart13' | { w: number; h: number }; // base de trabajo
```

### Clases de proporción (log-simétricas, mismo acomodo para W×H y H×W)

| Clase | r = ancho / alto | Acomodo |
|---|---|---|
| Columna | < 0,25 | Girada −90°, título en 1–2 líneas, emblema chico (o ninguno) |
| Alto | 0,25–0,5 | Título arriba en hasta 3 líneas, emblema al medio |
| Retrato | 0,5–0,8 | Título arriba, emblema, bajada |
| Cuadrado | 0,8–1,25 | Emblema arriba, título, bajada |
| Apaisado | 1,25–2 | Emblema a la izquierda, título y bajada a la derecha |
| Panorámico | 2–4 | Igual, o simétrico (emblema · título · emblema en espejo) para la vuelta de la taza |
| Franja | > 4 | Emblema, título largo, bajada al costado |
| Redondo | botón/sticker redondo | Margen 15 %, emblema arriba, título al centro |

- El motivo del fondo mantiene su tamaño en mm (no se estira).
- Si la bajada no llega a la letra mínima, se oculta y el título toma su espacio.
- Si el título no llega al mínimo, el emblema se achica (75 → 50 → 30 %) o, en lo apaisado, desaparece.

## Revisión antes de cortar (en orden de producción)

1. **Entra en la Maker**: Print Then Cut 171,45 × 235 (A4 183 × 270 y Carta 189 × 252 por confirmar);
   tapete 12×12 = 292 × 292, 12×24 = 292 × 597, Smart 13 in = 305 × 3600. Decide el lado menor (se puede girar).
   Si no entra: tramos = ⌈(L − 10) / (largo − 10)⌉ con 10 mm de traslape (HTV: unión a tope), o Smart.
2. **Espejo**: HTV, sublimación y vinil pegado por dentro del vidrio.
3. **Letra**: rojo bajo el mínimo de la técnica (impreso 2,5 · vinil 6 · HTV 8 mm; ×1,3 en manuscrita);
   ámbar bajo lo que se lee a la distancia del producto (distancia / 120). En la luneta cuenta la altura aparente.
4. **Zona**: dentro de la región, barrido del limpia, centro de la luneta, vidrio y polarizado.
5. **Técnica posible**: sublimación solo con fondo claro y recubrimiento; Stanley martillado no sella.
6. **Vasos**: frente ≤ 0,785 × Ø; envolvente ≤ vuelta − asa; alto ≤ alto útil; arco si la sagita > 1 mm
   (s = √(h² + (r1 − r2)²), Ro = s·r1/(r1 − r2), θ = 2π·r1/Ro).
7. **Polo**: plancha de 23 × 23 cm (más grande = dos planchados); ≤ 0,6 × pecho en el frente.

## Productos de la demo

| Producto | Objeto (medidas editables, ≈) | Zonas | Técnicas | Mapeo |
|---|---|---|---|---|
| Botón / imán | — | Cara completa; imán también como lámina | A + prensa | Plano |
| Lámina / foto | — | 9×13 … 15×20, A6, A5, 10×10, 15×15, propia | A | Plano |
| Sticker | — | Redondo, rectángulo, etiqueta 63,5 × 38,1, parachoques, marcapáginas | A (troquel o medio corte) | Plano |
| Taza | 11 oz Ø 82, 15 oz, enlozada | Frente 64, ambos lados, envolvente | D, B | Cilindro |
| Polo | S, M, L, XL, niño 8/12 (ancho de pecho) | Pecho, frente, espalda, manga | C, D | Tela |
| Stanley / tomatodo | Quencher 40 y 30 oz, IceFlow 30, Classic 1 qt, recto 750 ml | Frente, diestro, zurdo, nombre vertical u horizontal, envolvente | B | Cilindro / cono |
| Auto | Geely Coolray, Emgrand, GX3 Pro, Azkarra, Okavango (siluetas genéricas) | Luneta arriba/abajo/esquinas/centro, portón, parachoques; costado: franja entre ruedas, puertas, vidrio | B exterior | Perspectiva |

Cada producto tiene dos vistas: **Cómo queda** (para vender o aprobar) y **Para la Maker 5** (corte, zona segura, espejo,
área de Print Then Cut, asa, arco del cono, barrido del limpia, medida para Design Space).

## Orden sugerido

1. Paso 0 con la Maker 5: área real de Print Then Cut, medio corte, tapetes, PNG por color.
2. Motor N × M en main: `Lienzo` + clases de proporción, sin romper los botones (los tests de plantillas siguen pasando).
3. Revisión antes de cortar como funciones puras con `node:test`.
4. Simulador plano (botón, imán, lámina, sticker) y vinil por color.
5. Vasos (cilindro y cono) con «Mis objetos»; polo; auto.

## Por confirmar

- «Imágenes» de la conversación: ¿láminas/fotos impresas o **imanes**? La demo incluye los dos.
- Medidas reales de los vasos, tazas y polos que se compran (todas las de la demo son ≈, confirmar con wincha).
- Área imprimible en A4 y Carta en la Maker 5, y si el medio corte sale bien en el papel sticker.
