import type { BreadcrumbItem } from "../../components/generic/molecules/navigation/Breadcrumbs/Breadcrumbs.type.js";
import { catalogHref } from "./searchParams.js";
import { slugify } from "../slugify.js";

export type TaxonomyTypeLabelSource = {
  name?: string | null;
  fullName?: string | null;
};

/**
 * Short type label for trails: strip a leading class name so
 * "Scooter urbano retro" → "Urbano retro", "Moto deportiva" → "Deportiva".
 */
export function taxonomyTypeCrumbLabel(
  type: TaxonomyTypeLabelSource,
  className?: string | null,
): string {
  const raw = (type.fullName ?? type.name ?? "").trim();
  if (!raw) return "";
  const cls = className?.trim();
  if (!cls) return raw;

  const escaped = cls.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const stripped = raw.replace(new RegExp(`^${escaped}\\s+`, "i"), "").trim();
  if (!stripped || stripped.toLowerCase() === cls.toLowerCase()) return raw;
  return stripped.charAt(0).toUpperCase() + stripped.slice(1);
}

export type MotosTaxonomyTrailCopy = {
  /** Class-picker only, e.g. "Clases de moto". Omitted once a class is selected. */
  classes: string;
};

/** `/motos` — class picker (hub label only). */
export function buildMotosClassesTrail(
  copy: MotosTaxonomyTrailCopy,
): BreadcrumbItem[] {
  return [{ label: copy.classes }];
}

/**
 * `/motos/[class]` — class resolved; no hub crumb.
 * Link back to the class picker via main nav / parent pages.
 */
export function buildMotosTypesTrail(opts: {
  copy?: MotosTaxonomyTrailCopy;
  className: string;
  hrefQuery?: Record<string, string | undefined>;
}): BreadcrumbItem[] {
  return [{ label: opts.className }];
}

/** `/motos/[class]/[type]` — resolved class + type. */
export function buildMotosByTypeTrail(opts: {
  copy?: MotosTaxonomyTrailCopy;
  className: string;
  classSlug: string;
  type: TaxonomyTypeLabelSource;
  hrefQuery?: Record<string, string | undefined>;
}): BreadcrumbItem[] {
  return [
    {
      label: opts.className,
      href: catalogHref(`/motos/${opts.classSlug}`, opts.hrefQuery ?? {}),
    },
    {
      label: taxonomyTypeCrumbLabel(opts.type, opts.className),
    },
  ];
}

export type MotoDetailTrailOpts = {
  copy?: MotosTaxonomyTrailCopy;
  className?: string | null;
  type?: TaxonomyTypeLabelSource | null;
  brandName?: string | null;
  brandHref?: string | null;
  motoLabel: string;
  hrefQuery?: Record<string, string | undefined>;
};

/**
 * Detail trail (no hub): {class} → {type} → {brand} → {moto}.
 */
export function buildMotoDetailTrail(
  opts: MotoDetailTrailOpts,
): BreadcrumbItem[] {
  const q = opts.hrefQuery ?? {};
  const crumbs: BreadcrumbItem[] = [];

  const className = opts.className?.trim() || null;
  if (className) {
    const classSlug = slugify(className);
    crumbs.push({
      label: className,
      href: catalogHref(`/motos/${classSlug}`, q),
    });

    if (opts.type && (opts.type.name || opts.type.fullName)) {
      const typeLabel = taxonomyTypeCrumbLabel(opts.type, className);
      const typeSlug = slugify(opts.type.name ?? opts.type.fullName ?? "");
      if (typeLabel && typeSlug) {
        crumbs.push({
          label: typeLabel,
          href: catalogHref(`/motos/${classSlug}/${typeSlug}`, q),
        });
      }
    }
  }

  const brand = opts.brandName?.trim();
  if (brand && opts.brandHref) {
    crumbs.push({
      label: brand,
      href: catalogHref(opts.brandHref, q),
    });
  }

  crumbs.push({ label: opts.motoLabel });
  return crumbs;
}
