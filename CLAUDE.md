# Indicaciones para IA

Qué es el proyecto y cómo está hecho: `README.md`.

## Pruebas: en local, no en GitHub

Hay un solo desarrollador y no se quiere gastar cómputo de GitHub en pruebas. Por eso ahí están apagadas por defecto y **nada las corre por ti después del push**.

- **Antes de subir a `main`** corre en local `pnpm check`, `pnpm test` y `pnpm build`, y no subas si algo falla. `check` y `test` pueden ir a la vez; `build`, después de `check`. Si el cambio es solo de textos en `.md`, no hace falta.
- Mientras trabajas, corre solo el archivo que toca: `node --import tsx --test tests/stickers.test.ts`.
- **No pidas las pruebas en GitHub por costumbre.** Pon `[test]` en el mensaje del último commit (en un merge, el del merge) solo si hace falta:
  - no se pudieron correr en local, o dieron resultados dudosos;
  - cambió algo que puede portarse distinto en Linux: dependencias, versión de Node o pnpm, fuentes, lienzo (`@napi-rs/canvas`) o el propio job `test`;
  - el usuario lo pide.
- **Si hay más desarrolladores** (otro colaborador en el repo, o un PR de otra persona), propón dejarlas siempre encendidas con `gh variable set TEST_ALWAYS --body true` (`false`, o sin crear, las apaga). Es decisión del usuario.

Las condiciones están en el job `test` de `.github/workflows/deploy.yml`.

## Al escribir pruebas

Para recorrer las plantillas usa `loadRemembered` (`tools/load-templates.ts`): arma cada una una sola vez por medida. `loadTemplates` las arma de nuevo en cada llamada y es mucho más lento.
