# Escenas de producto

Renders propios (no fotos ni marcas) sobre los que el editor pone el diseño. Cada escena se calcula una vez con la GPU
y deja cuatro capas y una malla; el navegador solo las compone.

```bash
node generadores/mockups/render.mjs polo-frente --vista /tmp/polo.png   # prueba rápida
node generadores/mockups/render.mjs polo-frente                         # escribe las capas
```

## Contrato de `escenas/<id>.html`

```js
window.escena = {
  capas: ['fondo', 'tinte', 'sombra', 'brillo', 'fijo'],   // las que produce (ver abajo)
  async preparar({ ancho, muestras }) {},   // calcula todo
  capa(nombre) {},                          // dataURL image/webp
  datos() {},                               // { size:[w,h], domain:[u0,v0,u1,v1], grid:[nx,ny], points:[x,y,…] }
  async prueba() {},                        // dataURL image/png: composición de muestra, con el mismo orden de abajo
}
```

Todas las capas miden lo mismo (`size`, en px). Se componen así:

1. `fondo` (RGBA, opcional): lo que queda **debajo** del diseño y no cambia de color (vidrio, sombra en el piso, interior
   del cuello). Puede haber variantes `fondo-<variante>` (p. ej. `fondo-polarizado`), completas.
2. El **grupo**, armado aparte y luego puesto sobre `fondo`:
   - `tinte` (alfa, obligatoria): lo que toma el color elegido del producto; se rellena con ese color.
   - el **diseño**, deformado con la malla y recortado por `zona` (alfa, opcional; sin ella, por `tinte`).
   - `sombra` (gris, blanco = sin cambio): **multiplica** el grupo. Volumen, tela, costuras.
   - `brillo` (negro = sin cambio): se suma con **screen**. Reflejos y pliegues: es lo que se ve en los colores oscuros.
3. `fijo` (RGBA, opcional): lo que va **encima** y no cambia de color (tapa, sorbete, faros, placa, limpiaparabrisas).

El fondo general es transparente: el editor pone el suyo.

**Malla:** de coordenadas del producto a píxeles. `domain` va en unidades del producto (1 = su ancho de referencia) y la
grilla es de `nx × ny` puntos, por filas. Orígenes: polo, base del cuello al centro (unidad: ancho de pecho); tomatodo,
centro del cuerpo mirando a la cámara (unidad: diámetro; u es **arco**, no proyección); gorro, centro del panel frontal
(unidad: ancho del panel); auto, centro del borde inferior de la luneta (unidad: ancho de la luneta).
`v` crece hacia abajo.

La malla `maletera` de los autos no sale del generador: es una chapa casi plana, puesta a mano sobre el render (0,755 px por mm) y recortada
por `tinte` (`"sobre"`), porque `zona` solo cubre la luneta y el parachoques.
Al regenerar una escena de auto hay que volver a ponerla.

## Superficies del grupo (`superficie-*`)

No son productos: no llevan malla ni diseño deformado, y `datos()` devuelve `null` (no se escribe JSON). Son piezas que la
vista de grupo compone a cualquier medida. `superficie-cuadro`: `marco` (RGBA, 600 × 600 mm a 3 px/mm, va con
`border-image` en 9 partes de 38 mm: 24 de moldura y 14 de la sombra que echa sobre la tela) y `tela-sombra` / `tela-brillo`
(baldosas de 80 mm que se repiten: multiplican y se suman sobre el color de la tela).

`superficie-refri`: `puerta-sombra` y `puerta-brillo` (560 × 640 mm a 2 px/mm, en 9 partes de 40 mm con `fill`), `junta`
(la ranura del congelador, franja que se estira a lo ancho) y `tirador` (RGBA a su medida, con su sombra en la puerta).
`superficie-mochila`: `tinte` (la silueta, como máscara), `sombra`, `brillo` y `fijo` (el cierre), que se estiran enteros, y
`tela-sombra` (baldosa de 40 mm del poliéster con ripstop). Lo común (ruido, luz, pintar un shader) está en `comun/superficie.js`. Lino, madera, esmalte y lona salen de fotos CC0
de ambientCG (`texturas/`, ver su README): el shader solo pone la silueta y una luz de cuarto blanda; la textura es de foto.

```bash
node generadores/mockups/render.mjs superficie-cuadro --vista /tmp/cuadro.png   # prueba: 40 × 30 cm en lino
node generadores/mockups/render.mjs superficie-cuadro                           # escribe public/mockups/superficie-cuadro/
node generadores/mockups/render.mjs superficie-refri                            # (y lo mismo con superficie-mochila)
```
