import type { Company, Moto, MotoClass, MotoType } from "@moto125/domain-types";
import { mediaUrl } from "../mediaUrl.js";
import { catalogSlug } from "./normalize.js";
import type { FacetOption } from "./types.js";

export type CatalogIconIndex = {
  companyBySlug: Map<string, string>;
  typeBySlug: Map<string, string>;
  typeById: Map<string, string>;
  classBySlug: Map<string, string>;
  classById: Map<string, string>;
};

/** Build URL indexes from taxonomy / company catalogs (Strapi PNGs). */
export function buildCatalogIconIndex(opts: {
  companies?: readonly Company[] | null;
  motoTypes?: readonly MotoType[] | null;
  motoClasses?: readonly MotoClass[] | null;
}): CatalogIconIndex {
  const companyBySlug = new Map<string, string>();
  const typeBySlug = new Map<string, string>();
  const typeById = new Map<string, string>();
  const classBySlug = new Map<string, string>();
  const classById = new Map<string, string>();

  for (const c of opts.companies ?? []) {
    const url = mediaUrl(c.image?.url);
    if (!url) continue;
    const slug = catalogSlug(c.name);
    if (slug) companyBySlug.set(slug, url);
  }
  for (const t of opts.motoTypes ?? []) {
    const url = mediaUrl(t.image?.url);
    if (url) {
      if (t.documentId) typeById.set(t.documentId, url);
      const slug = catalogSlug(t.name ?? t.fullName ?? "");
      if (slug) typeBySlug.set(slug, url);
    }
    const c = t.motoClass;
    const curl = mediaUrl(c?.image?.url);
    if (curl && c) {
      if (c.documentId) classById.set(c.documentId, curl);
      const cslug = catalogSlug(c.name ?? "");
      if (cslug) classBySlug.set(cslug, curl);
    }
  }
  for (const c of opts.motoClasses ?? []) {
    const url = mediaUrl(c.image?.url);
    if (!url) continue;
    if (c.documentId) classById.set(c.documentId, url);
    const slug = catalogSlug(c.name ?? "");
    if (slug) classBySlug.set(slug, url);
  }

  return { companyBySlug, typeBySlug, typeById, classBySlug, classById };
}

/** Fill missing marca/tipo/clase iconUrls from a catalog index. */
export function enrichFacetIcons(
  facets: {
    marcas?: FacetOption[];
    tipos?: FacetOption[];
    clases?: FacetOption[];
  },
  index: CatalogIconIndex,
): void {
  for (const o of facets.marcas ?? []) {
    if (!o.iconUrl) o.iconUrl = index.companyBySlug.get(o.value);
  }
  for (const o of facets.tipos ?? []) {
    if (!o.iconUrl) o.iconUrl = index.typeBySlug.get(o.value);
  }
  for (const o of facets.clases ?? []) {
    if (!o.iconUrl) o.iconUrl = index.classBySlug.get(o.value);
  }
}

/**
 * Attach company / type / class images from catalogs onto nested moto refs
 * (mirror often omits nested media).
 */
export function hydrateMotoCatalogImages(
  motos: readonly Moto[],
  opts: {
    companies?: readonly Company[] | null;
    motoTypes?: readonly MotoType[] | null;
    motoClasses?: readonly MotoClass[] | null;
  },
): Moto[] {
  const companyById = new Map(
    (opts.companies ?? []).map((c) => [c.documentId, c] as const),
  );
  const typeById = new Map(
    (opts.motoTypes ?? []).map((t) => [t.documentId, t] as const),
  );
  const classById = new Map(
    (opts.motoClasses ?? []).map((c) => [c.documentId, c] as const),
  );

  return motos.map((m) => {
    const company =
      m.company && !m.company.image?.url
        ? (companyById.get(m.company.documentId) ?? m.company)
        : m.company;
    const catalogType = m.motoType?.documentId
      ? typeById.get(m.motoType.documentId)
      : undefined;
    const motoType = m.motoType
      ? {
          ...m.motoType,
          image: m.motoType.image?.url
            ? m.motoType.image
            : (catalogType?.image ?? m.motoType.image),
          motoClass: m.motoType.motoClass
            ? {
                ...m.motoType.motoClass,
                image: m.motoType.motoClass.image?.url
                  ? m.motoType.motoClass.image
                  : (catalogType?.motoClass?.image ??
                    classById.get(m.motoType.motoClass.documentId)?.image ??
                    m.motoType.motoClass.image),
              }
            : m.motoType.motoClass,
        }
      : m.motoType;

    if (company === m.company && motoType === m.motoType) return m;
    return {
      ...m,
      company: company
        ? { ...m.company!, image: company.image ?? m.company?.image }
        : m.company,
      motoType,
    };
  });
}
