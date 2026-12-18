# App Next `apps/moto125-ui` — cómo consume `@moto125/ui`

La app es **glue**: datos, rutas, SEO, analítica. Toda la UI visible sale de
`@moto125/ui`. Si una página necesita un trozo de UI que no existe, se crea en
el paquete (con test y story), no en la app.

## Responsabilidades

| Dónde | Qué hace | Qué NO hace |
|-------|----------|-------------|
| `app/**/page.tsx` (server) | Lee datos (`src/server/*`), mapea con mappers de `@moto125/ui`, devuelve **un** organism `*View` | HTML nativo, `className`, layout propio |
| `app/**/layout.tsx` / `template.tsx` | `UiAppProvider`, `SiteShell`, `PageFade` | Estilos ad hoc |
| `src/components/*Client.tsx` | Estado de cliente que depende de Next (router, searchParams, persistencia) alrededor de un organism | Pintar UI propia |
| `src/components/providers/UiAppProvider` | Inyecta `NextLink` + `router.push` en `UiProvider` | — |
| `src/components/seo/*` | JSON-LD (`<script type="application/ld+json">`) | — |
| `src/components/googleAnalytics/*` | Consent + GA | Diálogos a mano (usar `Overlay` + `Dialog`) |
| `src/server/*` | Selectors, proyecciones, paginación (sin React) | — |

## Reglas

- **A1 · Sin HTML nativo ni `className` en la app**, salvo excepciones
  técnicas: `<html>` / `<body>` en `app/layout.tsx`, `<script>` de JSON-LD y GA.
  Todo lo demás → componente de `@moto125/ui`.
- **A2 · Una página = un organism.** `page.tsx` prepara props y devuelve
  `<XxxView …/>`. Si necesitas componer varias piezas, eso es un organism
  nuevo en `moto125/organisms/{dominio}/`.
- **A3 · Contenido estático largo** (páginas legales, "sobre nosotros") →
  Markdown/contenido + organism de contenido del paquete
  (`ArticleMarkdown` / `Markdown`), no JSX con `<h2>`/`<p>`.
- **A4 · Copy de producto** en `@moto125/ui` (`messages/`) o en datos; la app
  no hardcodea labels de componentes.
- **A5 · Adaptadores Next** (Link, navigate, tracking) se inyectan por
  `UiAppProvider` o por props (`Link`, `onNavigate`, `markdownComponents`);
  nunca forkear un componente del paquete en la app.
- **A6 · Imports** desde `@moto125/ui` (shared + moto125 re-exportado) o
  `@moto125/ui/moto125`; nunca rutas internas `@moto125/ui/src/...`.

## Deuda conocida en la app

- `app/aviso-legal`, `app/politica-de-cookies`, `app/politica-de-privacidad`:
  JSX con HTML + Tailwind (A1, A3).
- `components/markdown/articleTrackingMarkdown`: pasa `className` (A1).
