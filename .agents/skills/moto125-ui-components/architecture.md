# Arquitectura `@moto125/ui`

Complementa [SKILL.md](SKILL.md). Las reglas R1–R6 son ejecutables
(`packages/ui/src/__test__/architecture.rules.ts`); R7–R12 se revisan a mano.

## Árbol

```
packages/ui/src/
  components/
    shared/{atoms|molecules|organisms}/{categoríaUI}/{Name}/
    shared/index.ts                       ← barril  → import { … } from "@moto125/ui"
    moto125/{atoms|molecules|organisms}/{dominio}/{Name}/
    moto125/index.ts                      ← barril  → import { … } from "@moto125/ui/moto125"
  hooks/          ← hooks genéricos reutilizables (sin dominio)
  contexts/       ← UiProvider (solo lo consumen organisms moto125)
  messages/       ← copy de producto (es)
  moto125/        ← mappers, nav, markdown, utils de dominio (no componentes)
  utils/          ← utilidades puras genéricas (cn, mediaReveal…)
  types/          ← polimorfismo, slots, hosts
  __test__/       ← guards de arquitectura
```

- **shared** — taxonomía UI: `actions`, `data`, `feedback`, `forms`, `icons`,
  `layout`, `media`, `navigation`, `surfaces`, `typography`, `content`.
  `shared/atoms/icons/` es plano con barril local.
- **moto125** — por **dominio**: `article`, `brand`, `catalog`, `browse`,
  `hero`, `home`, `moto`, `motos`, `search`, `site`, `specs`.
  - `organisms/catalog/` = chrome de browse (filter bars, rails), **no** Views.
  - `organisms/browse/BrowseLayout` = binder de página de listados.
  - Views (`*View`) viven en su dominio (`article/`, `brand/`, `motos/`…).

## ¿shared o moto125?

```
¿Usa tipos de @moto125/domain-types, copy de producto o tokens --moto125-*?
  sí → moto125
  no → shared   (aunque hoy solo lo use una pantalla de moto125)
```

Un componente "de moto125" que solo recibe strings, imágenes y callbacks es
**shared** con un binder moto125 delgado encima (ej. `ZoomableImage`).
Excepción: si compone atoms de moto125 (`CatalogCardShell`, tokens de marca),
se queda en moto125 aunque sus props sean genéricas (`MediaCard`,
`CatalogCard`), porque shared nunca importa de moto125 (R4). Los binders
(`ArticleMediaCard`, `MotoMediaCard`) solo mapean dominio → props.

## Capas

### Atom

Unidad mínima. **El único sitio donde se escribe HTML/SVG nativo y Tailwind.**

| Puede | No puede |
|-------|----------|
| JSX nativo, Tailwind, CVA, `cn` (solo `shared/atoms`) | Context |
| `component` polimórfico con whitelist, `forwardRef` | Importar molecules / organisms |
| `variant` / `size` / `tone` tipados | Tipos de dominio (en shared) |
| Hook fino de comportamiento | `className` en props públicas |

Atoms de `moto125` (`hero/`, `specs/`, `catalog/`) existen para nombrar un
primitivo de producto, pero **componen atoms de shared**: sin HTML nativo.

### Molecule

Patrón presentacional fijo. Compone atoms (y molecules simples).

- Shared → **Open** por defecto (`styles.ts` + `useSlots`).
- moto125 → **Sealed**, binder de dominio → shared.
- Sin Context: copy por `labels`, enlaces por `Link` / `component`.
- Si necesita un organism o Context → es un organism (promover) o hay que
  inyectar por props.

### Organism

Orquesta una región o vista. Puede anidar organisms.

| Árbol | Context | Rol |
|-------|---------|-----|
| shared | No | Orquesta con props (`Markdown`, `AutoCarousel`…) |
| moto125 | Sí (`useUiMessages`, `useUi().navigate`) | Vista de producto; **lee Context y lo baja por props** |

## Context split

**Antipatrón:** que algo fuera de `moto125/organisms` consuma el `UiProvider`
monolítico (`Link` + `navigate` + `messages`).

Patrón correcto:

```tsx
// moto125/organisms/moto/MotoView/MotoView.tsx
const m = useUiMessages();
return <MotoFichaTecnicaBlock ficha={moto.fichaTecnica} labels={m.moto.ficha} />;
```

```tsx
// moto125/molecules/moto/MotoFichaTecnicaBlock/MotoFichaTecnicaBlock.tsx
export function MotoFichaTecnicaBlock({ ficha, labels }: MotoFichaTecnicaBlockProps) { … }
```

## Open vs Sealed

```
¿moto125?                         → SEALED siempre
¿Molecule shared presentacional?  → OPEN (default)
¿Orquestación / flujo denso?      → SEALED (justificar en JSDoc)
```

**Open:** `Name.styles.ts` + `useSlots(styles, { slots, slotProps, extras })`
y un único árbol `slot.*`. Extensión = sustituir slots / slotProps, no crecer
if/else. Máx. 1 nivel.

**Sealed:** props tipadas, `ReactNode` nombrados, composición. Omitir una
región = no pintarla.

## `.tsx` purity (R6) y single return (R8)

| Vive en `Name.tsx` | Vive fuera |
|--------------------|------------|
| `"use client"`, imports | Tipos → `Name.type.ts` |
| **una** declaración: `export function Name` o `export const Name = forwardRef(…)` | Constantes → `Name.constants.ts` |
| llamadas a hooks, `useSlots` | Helpers puros → `Name.utils.ts` |
| **un** `return (` | Estado / effects → `Name.hooks.ts` o `src/hooks/` |
| | Subcomponentes → su propia carpeta (atom/molecule) |

## Anti-duplicación (R7)

Antes de crear, buscar en los barriles. Señales de duplicación y su salida:

| Señal | Extraer a |
|-------|-----------|
| Mismo atom con la misma combinación de 4+ props en 2 sitios | **variant** del atom o atom con nombre |
| Mismo bloque JSX ≥3 líneas en 2 componentes | molecule (o atom si es primitivo) |
| Misma lógica de estado/handlers en 2 componentes | hook (`src/hooks/useX.ts`) |
| Misma transformación de datos | `*.utils.ts` / `src/moto125/mappers` |
| N organisms con el mismo esqueleto y distinto contenido | organism shell con `ReactNode` nombrados + hook |

Ejemplo resuelto (referencia del patrón shell + hook): los cuatro filter bars
(`Article`, `Brand`, `Moto`, `TaxonomyNav`) componen el organism
`moto125/organisms/catalog/CatalogFilterBar` (panel, form oculto, toggle de
descatalogadas, limpiar, resumen) y el hook genérico
`src/hooks/useCatalogQueryNavigation` (modo controlado vs URL). Cada bar solo
aporta sus `MenuSubmenu` y su `patch`. El check y la etiqueta de opción de
menú son los atoms `MenuOptionCheck` / `MenuOptionLabel`.

## Estilos

| Superficie | Tailwind / `cn` / CVA | OwnProps / variants | `sx` | `className` público |
|------------|-----------------------|---------------------|------|---------------------|
| `shared/atoms` (impl) | Sí | Sí (API preferida) | Puente residual | **No** |
| `shared` molecules / organisms | **No** | Vía atoms | Solo token residual en slotProps Open | **No** |
| `moto125/**` | **No** | Vía composición | **No** | **No** |

Orden de decisión: OwnProp tipada → variant CVA → `sx` de token (último
recurso, solo shared). Nunca `className` ni strings Tailwind fuera de atoms.

## Hooks

- Un concern por hook; testeable sin montar el componente.
- Genérico y reutilizable → `src/hooks/useX.ts` (sin dominio).
- Local de un componente → `Name.hooks.ts`.
- Ejemplos: `useMediaInView`, `useMediaReveal`, `useDismissableMenu`,
  `useBrowseQueryState`, `useScrollProgress`.

## Tipado

- `NameOwnProps` (lo propio) + `NameProps` (OwnProps + host/polimorfismo).
- Binders: `Omit<SharedProps, "item"> & { article: Article }`.
- Imports relativos con extensión `.js`.
- `@moto125/domain-types` solo en `moto125/**` y `src/moto125/**`.

## Antipatrones

1. HTML/SVG nativo fuera de `shared/atoms` (R1).
2. `className` / Tailwind fuera de `shared/atoms`, o `className` como prop pública (R2).
3. `useUi` / `useUiMessages` / `useContext` fuera de `moto125/organisms` (R3).
4. Molecule que importa organism; shared que importa moto125 (R4).
5. slots / sx / styles en moto125 (R5).
6. Helpers, constantes o subcomponentes dentro del `.tsx` (R6).
7. Copiar y pegar un bloque en vez de extraerlo (R7).
8. Varios `return` JSX de hosts distintos (R8).
9. Effects / listeners en el cuerpo del componente en vez de un hook (R9).
10. Crecer `sx` en vez de añadir variants (R10).
11. Box-as-button, Button-as-anchor (R11).
12. Copy en español, tokens `--moto125-*` o `Catalog*` en shared (R12).
13. `memo` / `useMemo` / `useCallback` por defecto (solo con motivo medible).
14. Copiar deuda existente.

## Deuda

`packages/ui/src/__test__/architecture.debt.ts` es la foto de la deuda por
regla. El guard falla si aparece una violación nueva **o** si un archivo
listado ya no viola (para que la lista solo baje).

**Estado: todas las listas están vacías (R1–R6 sin deuda).** Cualquier
violación nueva rompe el guard: no se vuelve a añadir deuda, se arregla.

Hecho:

- Filter bars duplicados (R7) → `CatalogFilterBar` + `useCatalogQueryNavigation`.
- Context en molecules moto125 (R3) → lista vacía. Patrón aplicado: tipo
  `XLabels = Pick<UiMessages["x"], …>` en el `.type.ts` de la molecule, el
  organism hace `labels={m.x}` (o un helper `xLabels(m)` en `.utils.ts` cuando
  agrega varias secciones, p. ej. `articleContentLabels`). Una molecule que
  compone un organism (`ArticleContent` → `ArticleMarkdown`) se promueve a
  organism. Copy compartida entre molecules → util puro en `moto125/utils`
  (`taxonomyLabels.ts`).
- HTML nativo / Tailwind fuera de atoms (R1, R2) → listas vacías. Patrón:
  - Host con ref/style imperativo (scrub, medidas) → `Box` (polimórfico,
    `component="img"`/`"span"`, reenvía `ref`, `style` y `data-*`). No hace
    falta un atom nuevo si `Box` ya pinta lo que necesitas.
  - Markup con clases propias (frame + skeleton + img) → atom específico
    (`ZoomFrame`); la molecule conserva el estado en `.hooks.ts`
    (`useLightbox`).
  - Antes de escribir un hook, busca en `src/hooks` (`PageFade` reutiliza
    `useAllowTransitionsAfterMount` en vez de duplicar el doble rAF).
- moto125 Sealed (R5) → lista vacía. Patrón:
  - Si moto125 necesita retocar un componente de shared vía `slotProps`/`sx`,
    falta una prop tipada en shared: añádela (`Menu.triggerSize`,
    `ActionDock.overflowVisible` / `crowdedTrailing`, `PageFrame.flush`,
    `CardMedia.minWidthZero`, `IconButton size="mark"`). Los `data-*` de
    producto no se inyectan desde moto125: shared expone un atributo genérico
    (`data-action-dock-crowded`) y `theme.css` lo usa.
  - Chrome repetido en varias cards → una molecule con props tipadas
    (`CatalogCard`: moto, marca y taxonomía; `imageFit` cubre las variantes).
    Las cards de dominio solo mapean datos → props en su `.utils.ts`
    (`motoCatalogCardProps`).
  - Un componente con varias apariencias → dispatcher fino + una molecule por
    apariencia (`MediaCard` → `EditorialMediaCard` / `FeaturedMediaCard` /
    `CatalogCard`, copy común en `MediaCardCopy`).
- Una declaración por `.tsx` (R6) → lista vacía. Dónde va cada cosa:
  - Constantes → `X.constants.ts`; helpers puros → `X.utils.ts`; tipos →
    `X.type.ts`; Context + hooks de lectura → `X.context.ts` / `X.hooks.ts`.
  - Subcomponente → su propia carpeta (`MenuNestingBridge`,
    `BrowseChromeTop` / `BrowseChromeBottom`, `ArticleDockMenuGroups`).
  - Factories que devuelven componentes (`createMdLink`) → componente con
    prop (`MarkdownLink linkComponent`).
  - Instancia por defecto de un factory → `X.instance.ts`
    (`defaultMarkdownComponents`).
  - Helpers genéricos sin dominio → `src/utils` (`assignRef`).
  - El código muerto que aparece al partir un archivo se borra
    (`facetTriggerStart`, `ARTICLE_DOCK_MARK_TRIGGER_STYLE`).
- Dirección de imports (R4) → lista vacía: `RelatedArticlesCarousel` compone
  el organism `AutoCarousel`, así que se promovió a organism.
