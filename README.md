# qillqa

*qillqa*, en quechua: escritura, dibujo, diseño.

Mi taller de papelería: los diseños que corto en la Cricut Maker 5, cada uno con el significado de sus
piezas. Se ven en **https://luandaja.github.io/qillqa/**.

En la página de cada diseño puedes:

- elegir una pieza y moverla, arrastrándola o con las flechas (Mayúsculas: 5 mm por paso);
- ocultarla, para que no salga en la descarga;
- reescribir los textos, que se achican solos si ya no caben en su sector;
- verla en cartulina, vinilo dorado o vinilo negro;
- descargarla para Cricut o editable para Affinity.

Los cambios se guardan en tu navegador. «Deshacer mis cambios» vuelve al original.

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
