# `@moto125/ui`

Design system de moto125: componentes **shared** (genéricos, estilo MUI) y una
capa **moto125** (producto, tipada con `@moto125/domain-types`).

Las normas completas están en el skill
[`.agents/skills/moto125-ui-components`](../../.agents/skills/moto125-ui-components/SKILL.md).

## Estructura

```
src/components/
  shared/{atoms,molecules,organisms}/{categoríaUI}/{Name}/   genérico, sin dominio
  moto125/{atoms,molecules,organisms}/{dominio}/{Name}/      producto, siempre Sealed
```

| Capa | HTML nativo / Tailwind | Context |
|------|------------------------|---------|
| atoms | solo en `shared/atoms` | no |
| molecules | no, componen atoms | no |
| organisms | no, componen atoms + molecules | solo `moto125/organisms` |

## Imports

```ts
import { MediaCard, SectionHeader, UiProvider } from "@moto125/ui";
import { ArticleMediaCard } from "@moto125/ui/moto125";
import "@moto125/ui/styles.css";
```

## API

- `component` polimórfico con whitelist de hosts.
- `variant` / `size` / `tone` tipados (CVA en atoms).
- `slots` / `slotProps` (un nivel) solo en molecules Open de `shared`.
- `OwnProps` + herencia en binders (`Omit<MediaCardProps, "item">`).
- **Sin `className` ni `classes` públicos**: el estilo se controla con props tipadas.

```tsx
<ArticleMediaCard article={article} variant="outlined" size="large" />
```

## Guard de arquitectura

`src/__test__/architecture.guard.test.ts` hace cumplir las reglas R1–R6 del
skill (HTML nativo, Tailwind, Context, dirección de imports, moto125 Sealed,
un componente por `.tsx`). La deuda existente está en
`src/__test__/architecture.debt.ts` y **solo puede reducirse**.

## Scripts

```bash
pnpm --filter @moto125/ui typecheck
pnpm --filter @moto125/ui test
pnpm --filter @moto125/ui build
pnpm --filter @moto125/ui storybook
```

Grupos de Storybook: **Shared**, **moto125**, **Pages** (fixtures).
