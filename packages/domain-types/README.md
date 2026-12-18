# `@moto125/domain-types`

Tipos de dominio moto125 (entidades de contenido + shapes Strapi). Sin SDK ni runtime de negocio.

## Uso

```ts
import type { Article, Moto, Company, Config } from "@moto125/domain-types";
```

Consumidores principales:

- `@moto125/api-client` — reexporta estos tipos (compatibilidad).
- `@moto125/ui/moto125` — binders de UI tipados con estas entidades.
- content-cache / app — vía api-client o import directo.
