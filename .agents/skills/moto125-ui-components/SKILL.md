---
name: moto125-ui-components
description: >-
  Reglas y arquitectura de los componentes React de moto125: @moto125/ui
  (shared vs moto125, atoms/molecules/organisms, Open vs Sealed, fileset,
  context split, anti-duplicación) y cómo los consume la app Next
  apps/moto125-ui. Usar al crear, editar, revisar o refactorizar cualquier
  componente en packages/ui o cualquier página/componente en apps/moto125-ui,
  o cuando se mencionen atoms, molecules, organisms, shared, slots,
  slotProps, UiProvider o el guard de arquitectura.
---

# moto125-ui-components

Normas para React en [`packages/ui`](../../../packages/ui) (`@moto125/ui`) y su
consumo desde [`apps/moto125-ui`](../../../apps/moto125-ui).
Leer **antes** de tocar componentes. **No copiar deuda existente**: que un
archivo ya lo haga no lo convierte en patrón.

Detalle: [architecture.md](architecture.md) · Recetas: [recipes.md](recipes.md) ·
Floating: [floating-layers.md](floating-layers.md) · App Next: [app.md](app.md)

## Dos árboles, tres capas

```
packages/ui/src/components/
  shared/{atoms|molecules|organisms}/{categoríaUI}/{Name}/   ← genérico, reutilizable, sin dominio
  moto125/{atoms|molecules|organisms}/{dominio}/{Name}/      ← producto, siempre Sealed
```

| Capa | Qué es | HTML nativo / Tailwind | Context | Puede importar |
|------|--------|------------------------|---------|----------------|
| **Atom** | Primitivo visual (Box, Text, Button, Image…) | **Sí, solo en `shared/atoms`** | No | utils, hooks, tipos |
| **Molecule** | Patrón presentacional fijo | **No** → compone atoms | No | atoms, molecules |
| **Organism** | Región / vista que orquesta | **No** → compone atoms y molecules | **Solo moto125** | atoms, molecules, organisms |

- `shared` = **todo lo genérico**. Si un componente no necesita tipos de dominio
  (`Article`, `Moto`, `Company`…) ni copy de producto, va en `shared`.
- `moto125` = binders y vistas de producto. Sus atoms **componen atoms de shared**
  (nunca HTML nativo).
- No hay `templates/`: las páginas son organisms moto125 (`*View`) por dominio.

## Reglas duras (las hace cumplir el guard)

`src/__test__/architecture.guard.test.ts` + `architecture.rules.ts`. Cualquier
violación nueva rompe `pnpm --filter @moto125/ui test`.

| # | Regla | Si la necesitas romper… |
|---|-------|-------------------------|
| **R1** | **JSX intrínseco (`div`, `span`, `img`, `input`, `p`, `svg`…) solo en `shared/atoms`.** Iconos en `shared/atoms/icons`. | Falta un atom → **créalo** en `shared/atoms` y compónlo. |
| **R2** | `className`, `cn`, `clsx`, `twMerge`, strings Tailwind **solo dentro de `shared/atoms`**. Nunca `className` en props públicas. | Añade una variant CVA u OwnProp tipada al atom. |
| **R3** | **React Context** (`useContext`, `useUi`, `useUiMessages`) **solo en `moto125/organisms`**. | El organism lee el Context y pasa `labels` / `Link` / callbacks por props. |
| **R4** | Dirección de imports: atoms ← molecules ← organisms. `shared` nunca importa `moto125` ni `@moto125/domain-types`. | Molecule que necesita un organism → promover a organism o extraer la pieza a molecule. |
| **R5** | `moto125` es **Sealed**: sin `slots`, `slotProps`, `useSlots`, `sx`, `*.styles.ts`. | Si necesita slots es genérico → muévelo a `shared`. |
| **R6** | **Un `.tsx` = una declaración de módulo** (el componente). Sin helpers, constantes ni subcomponentes en el mismo archivo. | `Name.utils.ts` / `Name.constants.ts` / `Name.hooks.ts` / carpeta propia. |

**Deuda:** `src/__test__/architecture.debt.ts` lista los archivos que hoy violan
cada regla. **Solo puede reducirse.** Al arreglar un archivo, bórralo de la
lista (el test falla si sigue listado). Nunca añadas entradas: arregla el código.

## Reglas de diseño (revisión, no automáticas)

- **R7 · Anti-duplicación (regla de dos).** Antes de escribir, busca en
  `shared/index.ts` y `moto125/index.ts`. La **segunda** vez que aparece el
  mismo bloque JSX (≥3 líneas o la misma combinación de props de un atom) o la
  misma lógica, se extrae: JSX → atom/molecule; lógica → hook; transformación
  → `*.utils.ts`. Combinaciones de props repetidas de un atom → **variant** del atom.
- **R8 · Un solo `return (` JSX.** Ramas `if (x) return <A/>; return <B/>` de
  hosts distintos → slots (Open) o componente aparte. Lógica antes del return =
  destructuring + llamadas a hooks; nada más.
- **R9 · Lógica fuera del paint.** Effects, listeners, IntersectionObserver,
  dismiss, estado derivado → hook (`src/hooks/` si es reutilizable,
  `Name.hooks.ts` si es local).
- **R10 · Estilo por API tipada.** Orden: OwnProp tipada → variant CVA → (último
  recurso, en shared) `sx` de tokens. `sx` no crece.
- **R11 · Hosts semánticos con whitelist.** Box ≠ `button`; Button ≠ `a`
  (usar `Anchor`). Landmarks (`Main`, `Nav`, `Aside`, `Footer`…) son atoms.
- **R12 · Generic sin producto.** En `shared`: sin `Catalog*`, `--moto125-*`,
  copy en español hardcodeado, `data-catalog-*`. Labels por props.

## Open vs Sealed

| Modo | API de extensión | Cuándo |
|------|------------------|--------|
| **Open** | `slots` + `slotProps` (1 nivel) + `Name.styles.ts` + `useSlots` | **Default** para molecules de `shared` presentacionales |
| **Sealed** | Props tipadas + `ReactNode` nombrados (`filters`, `sort`, `children`) | Orquestación densa en shared (justificada) y **todo moto125** |

Máx. **1 nivel** de slots: prohibido drill-down o re-exportar slots del hijo.

## Context split

| Concern | Dónde vive | Cómo llega a shared |
|---------|------------|---------------------|
| Link | Capacidad | Prop `component` / `Link` (default `<a>`) |
| messages / i18n | moto125 organisms | Prop `labels` / `ariaLabel` |
| navigate | moto125 organisms / host | Callback por props |
| Theme / tokens | Único Context genérico aceptable (futuro) | — |

## Fileset

| Archivo | Cuándo |
|---------|--------|
| `Name.tsx` | Siempre — solo el componente (+ `"use client"`) |
| `Name.type.ts` | Siempre — `NameOwnProps` / `NameProps` |
| `Name.variants.ts` | Atoms con CVA |
| `Name.styles.ts` | Solo Open (shared) |
| `Name.constants.ts` / `Name.utils.ts` / `Name.hooks.ts` | Según necesidad |
| `Name.test.tsx` + `Name.stories.tsx` | Obligatorio en componente nuevo o rewrite |

Imports con extensión `.js`. Export en el barril (`shared/index.ts` o
`moto125/index.ts`). Story title: `Shared/{Capa}/{Categoría}/{Name}` o
`Moto125/{Capa}/{Dominio}/{Name}` (p. ej. `Moto125/Organisms/Catalog/CatalogFilterBar`).
Storybook no incluye `@storybook/test`: callbacks de stories como `() => {}`.

## Checklist

```
- [ ] ¿Existe ya algo parecido en shared/index.ts o moto125/index.ts? (R7)
- [ ] Árbol: shared (sin dominio) o moto125 (dominio, Sealed)
- [ ] Capa: atom / molecule / organism; imports solo hacia abajo (R4)
- [ ] Cero HTML nativo y cero className fuera de shared/atoms (R1, R2)
- [ ] Context solo en moto125/organisms; resto recibe labels/Link por props (R3)
- [ ] .tsx con una sola declaración; helpers fuera (R6); un solo return (R8)
- [ ] Lógica en hooks (R9); estilo por OwnProps/variants (R10)
- [ ] Barril + test + story
- [ ] pnpm --filter @moto125/ui typecheck && pnpm --filter @moto125/ui test
- [ ] Si arreglaste deuda: bórrala de architecture.debt.ts
```

## Referencias canónicas

- Atom: `shared/atoms/actions/Button`
- Molecule Open: `shared/molecules/content/SectionHeader`
- Binder moto125: `moto125/molecules/media/ArticleMediaCard`
- Shell + hook contra duplicación: `moto125/organisms/catalog/CatalogFilterBar` + `src/hooks/useCatalogQueryNavigation`
- Filas de menú: `MenuOption` + `MenuOptionCheck` + `MenuOptionLabel`
- Floating: `Popover` → `Menu` → `MenuSubmenu` / `Select` ([floating-layers.md](floating-layers.md))
- Layout de página: `shared/molecules/layout/PageFrame` + `Grid`; binder de browse `moto125/organisms/browse/BrowseLayout`
