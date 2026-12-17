# Licencias de los assets de botones

Todos los assets de `public/botones/assets/` vienen de cuatro fuentes libres que permiten uso comercial
(botones impresos y vendidos). Los SVG se optimizaron con SVGO (sin metadatos/comentarios) y los
iconos se recolorearon a `#18211d`; ningún otro cambio de dibujo.

| Pack | Fuente | Licencia | Archivo |
|---|---|---|---|
| `emoji` | Fluent Emoji (estilo Flat) — https://github.com/microsoft/fluentui-emoji (commit 1ffb34c) | MIT, © Microsoft Corporation | `fluent-emoji-MIT.txt` |
| `banderas` (países) | Noto Emoji `third_party/region-flags/svg` — https://github.com/googlefonts/noto-emoji (commit 99701e0) | Dominio público / exentas de copyright | `noto-region-flags-PUBLIC-DOMAIN.txt` |
| `banderas/orgullo.svg` | Noto Emoji `2D/svg/emoji_u1f3f3_200d_1f308.svg` | Apache 2.0 según el README de noto-emoji ("tools and most image resources"); el archivo LICENSE raíz del repo es OFL 1.1 — ambas permiten uso comercial | `noto-emoji-LICENSE.txt` |
| `iconos` (Tabler) | `@tabler/icons` 3.55.0, set *filled* — https://tabler.io/icons | MIT, © Paweł Kuna | `tabler-icons-MIT.txt` |
| `iconos` (Phosphor) | `@phosphor-icons/core` 2.1.1, peso *fill* — https://phosphoricons.com | MIT, © Phosphor Icons | `phosphor-icons-MIT.txt` |
| `doodles` | Open Doodles — https://www.opendoodles.com | CC0 1.0 (dominio público) | `open-doodles-CC0.txt` |
| `dibujos` | Ilustraciones originales de qillqa | Propias, uso libre en tus botones | `dibujos-qillqa.txt` |
| `recursos` | Dibujos de las plantillas de qillqa | Propias, uso libre en tus diseños | `dibujos-qillqa.txt` |

No hay wiphala: no existe en ninguna de las fuentes aprobadas.

## Líneas de atribución

- Emoji: «Fluent Emoji © Microsoft Corporation, licencia MIT».
- Banderas: «Banderas: region-flags (Noto Emoji), dominio público». Bandera arcoíris: «Noto Emoji © Google, Apache 2.0».
- Iconos: «Tabler Icons © Paweł Kuna (MIT) · Phosphor Icons © Phosphor Icons (MIT)».
- Doodles: «Open Doodles por Pablo Stanley, CC0» (no obligatorio).

Las licencias MIT piden conservar el aviso de copyright y la licencia junto a las copias del software/archivos;
basta con mantener esta carpeta junto a los SVG. Un botón impreso no necesita llevar créditos.

## Logos de lenguajes y herramientas

Las plantillas «Mi stack» (Programadores) llevan 16 logos de Simple Icons 16.41.0 (CC0), guardados como trazos en
`src/lib/proyectos/plantillas/programadores/_logos.ts`. Algunos tienen licencia propia (Git CC BY 3.0, Rust CC BY-SA 4.0,
Angular CC BY 4.0, Vue CC BY-NC-SA 4.0) y todos son marcas de sus dueños: son para stickers de uso personal, no para vender.
Detalle en `simple-icons.txt`.
