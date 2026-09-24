# Fixtures

Snapshot en formato `ContentCacheState` (mismo contrato que
`apps/moto125-ui/.cache/mirror.json`).

| Archivo | Commit | Uso |
|---------|--------|-----|
| `mirror.min.json` | sí | Mirror truncado con entidades reales (CI / Storybook / Vitest) |
| `mirror.json` | no | Opcional: copia local del mirror completo de la app |
| `loaders.ts` | sí | Getters dinámicos + defaults para tests |
| `resolveMirror.mjs` | sí | Resuelve `mirror.json` → fallback `mirror.min.json` |

## Stories interactivas

`src/__stories__/fixtureControls.ts` expone controles Storybook:

- `articleSlugControl()` / `motoKeyControl()` / `companyNameControl()`
- `fixtureLimitControl()` / `articleTypeControl()`

Las stories resuelven la entidad en `render` con `requireArticleBySlug`, etc.

## Cómo enriquecer en local

```bash
cp apps/moto125-ui/.cache/mirror.json packages/ui/fixtures/mirror.json
```

Vitest y Storybook usan el alias `@moto125/ui-fixtures-mirror` (elige full si existe).

## Regenerar el min

```bash
node packages/ui/scripts/slice-mirror.mjs
```

Lee `fixtures/mirror.json` si existe; si no, `apps/moto125-ui/.cache/mirror.json`.
