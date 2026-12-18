# Fixtures

Datos con la forma de `ContentCacheState` (mismo contrato que
`apps/moto125-ui/.cache/mirror.json`).

| Archivo | En git | Uso |
|---------|--------|-----|
| `sampleMirror.ts` | sí | Contenido **inventado** y tipado: tests, CI y Storybook |
| `mirror.json` | no | Opcional: copia local del contenido real, solo para Storybook |
| `loaders.ts` | sí | Getters + valores por defecto para tests y stories |
| `resolveMirror.mjs` | sí | Storybook: `mirror.json` si existe; si no, `sampleMirror.ts` |

El repositorio es público: **no subas contenido real de la web**. Si un test
necesita otro caso, añádelo inventado a `sampleMirror.ts`.

Los tests usan siempre `sampleMirror.ts`, así que dan lo mismo en local y en CI.

## Stories interactivas

`src/__stories__/fixtureControls.ts` expone controles Storybook:

- `articleSlugControl()` / `motoKeyControl()` / `companyNameControl()`
- `fixtureLimitControl()` / `articleTypeControl()`

Las stories resuelven la entidad en `render` con `requireArticleBySlug`, etc.

## Ver contenido real en el Storybook local

```bash
cp apps/moto125-ui/.cache/mirror.json packages/ui/fixtures/mirror.json
```
