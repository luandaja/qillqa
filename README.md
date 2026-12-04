# qillqa

*qillqa*, en quechua: escritura, dibujo, diseño.

Para no perder mis diseños de corte (Cricut Maker 5). **https://luandaja.github.io/qillqa/**

En cada diseño:

- **Mover** piezas arrastrándolas (con imán a bordes y centros; `Alt` lo apaga) o con las flechas.
- **Ocultar** piezas: no salen en la descarga.
- **Editar textos**: se achican si ya no caben.
- **Colores**: presets, colores Cricut (nombres reales, tonos aproximados), color libre, cuentagotas.
- **Fotos**: una del material (lo que queda después de cortar) y otra del fondo (lo que se ve). Solo en tu navegador.
- **Deshacer y rehacer**: ⌘Z / Ctrl+Z y ⇧⌘Z / Ctrl+Y (también deshace «Restaurar original»).
- **Descargar** para Cricut o para Affinity.

## Botones

**https://luandaja.github.io/qillqa/botones/** · diseñador para la botonera: cuadrados (corte 60 mm, se ven 50) y circulares (corte 69 mm, se ven 58).

- Fondo liso, degradado o tejido (rombos, grada, zigzag, chakana, rayas).
- Textos con 9 fuentes, borde, sombra y curva («Arco arriba» / «Arco abajo» siguen el borde de la cara).
- Imágenes: mover, acercar (rueda), girar, espejo, recorte con forma y marco, filtros (b/n, sepia, duotono, posterizar, brillo, contraste, saturación) y **quitar fondo** (varita, borrador, recuperar).
- Varios diseños guardados en el navegador (IndexedDB, con sus fotos); cada uno con sus copias.
- PDF A4 a 300 dpi para imprimir, SVG de corte para Cricut (zip si son varias hojas), PNG de un botón.

Las medidas están en `src/lib/botones/config.ts`.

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
```

Cada push a `main` publica el sitio en GitHub Pages (`.github/workflows/deploy.yml`).
