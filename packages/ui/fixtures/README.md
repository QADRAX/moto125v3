# Fixtures

JSON curados (one-shot desde MCP / API real). Fuera de `src` (no van al build del design system).
No dump completo; no fetch en Storybook.

Importar tipado vía `loaders.ts` (`@moto125/ui-fixtures/loaders` en Vitest / Storybook).

| Archivo | Origen |
|---------|--------|
| `articles/featured-hero.json` | Artículo Zontes 125V (slug real) |
| `articles/card-grid.json` | 4 artículos recientes |
| `motos/detail-full.json` | SYM ADX 125 (`moto125Id` 1160) |
| `motos/grid-sample.json` | 4 motos activas |
| `brands/detail-full.json` | SYM |
| `brands/grid-sample.json` | 4 marcas |

Regenerar (manual): `node scripts/write-fixtures.mjs` o re-pull MCP y volver a escribir.
