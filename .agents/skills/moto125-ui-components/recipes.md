# Recetas — crear / editar componentes `@moto125/ui`

## 0. Decidir árbol, capa y modo

1. **Busca primero** en `shared/index.ts` y `moto125/index.ts`. ¿Existe algo
   que con una variant o un slot nuevo sirva? → extiéndelo (R7).
2. ¿Necesita tipos de dominio, copy o tokens de producto? sí → **moto125**
   (Sealed). no → **shared**.
3. ¿Pieza mínima que pinta HTML? → **atom** de `shared`.
4. ¿Patrón presentacional fijo? → **molecule** (Open en shared; binder Sealed en moto125).
5. ¿Orquesta una región / vista, o necesita Context? → **organism**
   (Context solo en moto125).
6. ¿Lógica no visual? → **hook** (`src/hooks/` o `Name.hooks.ts`).

## 1. Atom shared

Ruta: `packages/ui/src/components/shared/atoms/{categoría}/{Name}/`

```
Name.tsx            # solo export const Name = forwardRef(…) / export function Name
Name.type.ts        # NameOwnProps + NameProps
Name.variants.ts    # CVA si hay variant/size/tone
Name.constants.ts   # opcional
Name.test.tsx
Name.stories.tsx    # title: "Shared/Atoms/{Categoría}/{Name}"
```

- Polimórfico (`component`) con **whitelist** de hosts + `forwardRef`.
- Tailwind / `cn` solo aquí. Sin `className` en `OwnProps`.
- Sin Context, sin slots, sin dominio.
- Export en `shared/index.ts`.

Referencia: `shared/atoms/actions/Button`.

## 2. "Necesito un `<div>` / `<span>` / `<img>` / `<input>` en un molecule u organism"

No lo escribas ahí (R1). En orden:

1. ¿Lo cubre un atom existente? `Box`, `Stack`, `Text`, `Heading`, `Image`,
   `Figure`, `List`/`ListItem`, `Form`, `HiddenField`, `VisuallyHidden`,
   `Main`/`Nav`/`Aside`/`Footer`, `Card*`, `Table*`, `MediaThumb`,
   `MenuOption` + `MenuOptionCheck` + `MenuOptionLabel`… → úsalo.
2. ¿Le falta una prop? → añade una OwnProp / variant tipada al atom.
3. ¿Es un primitivo nuevo (p. ej. `<input type="hidden">`, `<img>` con ref y
   data-attrs, wrapper con animación)? → **crea un atom** en `shared/atoms`
   (ej. `HiddenField`, `FadeIn`) con test y story.

Lo mismo con `className`/Tailwind (R2): la clase va dentro de un atom como
variant, nunca en el molecule.

## 3. Molecule shared Open (default)

```
Name.tsx / Name.type.ts / Name.styles.ts
Name.hooks.ts / Name.utils.ts / Name.constants.ts   # según necesidad
Name.test.tsx / Name.stories.tsx
```

```tsx
"use client";

import { useSlots } from "../../../../../types/useSlots.js";
import type { NameProps } from "./Name.type.js";
import { nameStyles } from "./Name.styles.js";
import { useNameState } from "./Name.hooks.js";

export function Name({ slots, slotProps, labels, ...rest }: NameProps) {
  const state = useNameState(rest);
  const slot = useSlots(nameStyles, { slots, slotProps });

  return (
    <slot.root.Component {...slot.root.props}>
      <slot.trigger.Component {...slot.trigger.props} />
    </slot.root.Component>
  );
}
```

- Copy por `labels`; enlaces por `Link` / `component`. Sin Context.
- Un nivel de slots. Sin Tailwind ni `*ClassName` en `styles.ts`.
- Floating: [floating-layers.md](floating-layers.md).

Referencia: `shared/molecules/content/SectionHeader`.

## 4. Molecule / organism shared Sealed

- Solo con orquestación densa (justificar en JSDoc).
- Props tipadas + `ReactNode` nombrados. Sin `styles.ts`. Sin Context.

Page chrome: `shared/molecules/layout/PageFrame` + `StickyDock` /
`FilterMenu` / `PaginationDock` / `Grid`.

## 5. Binder moto125 (molecule Sealed)

```tsx
export function ArticleMediaCard({ article, ...rest }: ArticleMediaCardProps) {
  return <MediaCard {...rest} item={mapArticleToMediaCardItem(article)} />;
}
```

- Cero estilos / slots / sx / className.
- **Sin Context**: `labels` / `Link` llegan por props desde el organism.
- Mapeos en `Name.utils.ts` o `src/moto125/mappers/`.
- Ruta: `moto125/molecules/{dominio}/{Name}/`. Export en `moto125/index.ts`.

## 6. Organism moto125 (vista / región)

- Sealed. **Único sitio** donde se lee `useUiMessages()` / `useUi()`.
- Baja `labels`, `Link`, `navigate` (callbacks) a molecules y shared.
- Sin HTML nativo ni Tailwind: solo composición.
- Ruta: `moto125/organisms/{dominio}/{Name}/`. Filter bars →
  `organisms/catalog/`; binder de listados → `organisms/browse/BrowseLayout`.

## 7. Extraer duplicación

1. Localiza las ≥2 copias (grep del bloque o de la combinación de props).
2. Clasifica: JSX primitivo → atom/variant · JSX compuesto → molecule ·
   estado/handlers → hook · datos → utils/mapper.
3. Crea la pieza con test, sustituye **todas** las copias en el mismo cambio.
4. Si el esqueleto entero se repite (p. ej. los filter bars), crea un shell
   Sealed con `ReactNode` nombrados + un hook para la lógica común; cada
   variante solo aporta su contenido.

## 8. Pagar deuda del guard

1. Elige un archivo de `src/__test__/architecture.debt.ts`.
2. Arréglalo siguiendo la receta correspondiente (2, 6, 7…).
3. Bórralo de la lista de esa regla (el guard falla si lo dejas).
4. `pnpm --filter @moto125/ui typecheck && pnpm --filter @moto125/ui test`.

## 9. Checklist post-cambio

```
- [ ] Busqué antes de crear; sin duplicados nuevos (R7)
- [ ] Árbol y capa correctos; imports solo hacia abajo (R4)
- [ ] HTML/Tailwind solo en shared/atoms (R1, R2)
- [ ] Context solo en moto125/organisms (R3)
- [ ] moto125 Sealed (R5); .tsx con una declaración (R6); un return (R8)
- [ ] Barril + test + story
- [ ] typecheck + test verdes (incluye architecture.guard)
```

## 10. Storybook

```bash
pnpm --filter @moto125/ui storybook
```
