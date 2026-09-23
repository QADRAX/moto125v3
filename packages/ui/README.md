# `@moto125/ui`

Design system moto125: UI **genérica** MUI-like + capa **moto125** tipada con `@moto125/domain-types`.

## Packages relacionados

- `@moto125/domain-types` — tipos de dominio (Article, Moto, Company, …)
- Esta lib **no** depende de `@moto125/api-client` en runtime de genéricos; solo `domain-types` vía entry `moto125`.

## Estructura

```
src/components/
  generic/{atoms,molecules,organisms}
  moto125/{atoms,molecules,organisms}
```

## Imports

```ts
import { MediaCard, SectionHeader, UiProvider } from "@moto125/ui";
import { ArticleMediaCard } from "@moto125/ui/moto125";
import "@moto125/ui/styles.css";
```

## API MUI-like

- `component` polimórfico
- `slots` / `slotProps` / `classes`
- `OwnProps` + herencia (`Omit<MediaCardProps, "item">`)
- `variant` / `size` / `color` (CVA)

## Dominio fácil de extender

```tsx
<ArticleMediaCard
  article={article}
  variant="outlined"
  classes={{ title: "uppercase" }}
/>
```

## Storybook

```bash
pnpm --filter @moto125/ui storybook
```

Grupos: **Generic**, **moto125**, **Pages** (fixtures).

## Migración futura a moto125-ui

1. Añadir `"@moto125/ui": "workspace:*"` y `"@moto125/domain-types": "workspace:*"`.
2. `UiProvider` + import de styles + `@source` Tailwind hacia este package.
3. Sustituir componentes de la app por generic/moto125.
4. Borrar `apps/moto125-ui/src/components` migrados.
