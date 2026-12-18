# Floating layers — MUI-like API

Scope: capas flotantes en `@moto125/ui`.  
Pirámide pública: **`Popover` → `Menu` → `MenuSubmenu` / `Select`**.  
Modal: **`Portal` → `Overlay` → `Dialog`** (camino aparte; no mezclar).

Seguir [SKILL.md](SKILL.md) (Open, `.tsx` purity, fileset). Corte limpio: **cero** CatalogSort/View/IconFacetMenu.

## Mapeo

| MUI | `@moto125/ui` |
|-----|----------------|
| Portal | atom `Portal` |
| Modal / Backdrop | atoms `Overlay` + `Dialog` |
| Popover | molecule Open `Popover` |
| Menu | molecule Open `Menu` (+ atoms `MenuItem` / `MenuOption` / `MenuSurface`) |
| Nested menu | molecule Open `MenuSubmenu` (cascade sm+ / drill-in narrow) |
| Select | molecule Open `Select` |
| Dock filters | molecule Open `FilterMenu` (Menu + badge; children = `MenuSubmenu`s) |
| Domain sort/view/group/facets | moto125 **Sealed** binders / composición sobre `Menu` / `FilterMenu` |

Atom `MenuAnchor` = wrapper `position: relative` (antes atom `Menu`). Stack hover nav (`MenuButton`/`MenuPanel`) es otro camino.

## Exclusive open

`ExclusiveOpenProvider` + `Menu`/`FilterMenu` `exclusiveId` — solo una superficie de dock abierta.  
`BrowseLayout` envuelve las acciones del StickyDock.

## Regla

- Caja anclada sin scrim → `Popover` (nunca listeners dismiss en producto).
- Lista → `Menu`.
- Facetas anidadas con búsqueda → `MenuSubmenu` dentro de `FilterMenu` / `Menu`.
- Valor + opciones en formularios → `Select`.
- Scrim / bloqueo página → `Overlay` + `Dialog`.
- `Dialog` ya trae foco (entrada, trampa, retorno), Escape y bloqueo de scroll
  (`useModalLayer`); no reimplementarlos. Contenido: `DialogHeader` + `DialogSection`.

## Fileset (molecules Open)

```
Name.tsx / Name.type.ts / Name.styles.ts
Name.hooks.ts · constants/utils si hace falta
Name.test.tsx / Name.stories.tsx
```

## Living forms (shared)

Tras el corte: **`FilterChip`**, **`FilterMenu`**, **`Select`**.  
Sort/View viven en moto125 sealed, no en `shared/molecules/forms`.

## Guards

`forms-molecules.guard.test.ts` — living set = FilterChip + FilterMenu + SearchField + Select; sin carpetas Catalog\*/IconFacet\*.
