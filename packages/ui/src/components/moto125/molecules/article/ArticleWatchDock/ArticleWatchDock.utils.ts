import type { Article, Company, Moto } from "@moto125/domain-types";
import { slugify } from "../../../../../utils/slugify.js";
import { articleCatalogHref } from "../../../../../utils/catalog/searchParams.js";
import {
  mapCompanyToMediaCardItem,
  mapMotoToMediaCardItem,
} from "../../../../../moto125/mappers/mediaCardMappers.js";
import type {
  ArticleWatchDockBrand,
  ArticleWatchDockData,
  ArticleWatchDockLabels,
  ArticleWatchDockMenuGroup,
} from "./ArticleWatchDock.type.js";

const ARTICLES_PATH = "/articulos";

function companyKey(company: Company): string {
  return company.documentId?.trim() || `id-${company.id}`;
}

function motoMatchesCompany(moto: Moto, company: Company): boolean {
  const linked = moto.company;
  if (!linked) return false;
  if (
    company.documentId &&
    linked.documentId &&
    company.documentId === linked.documentId
  ) {
    return true;
  }
  if (company.id != null && linked.id != null && company.id === linked.id) {
    return true;
  }
  const a = slugify(company.name ?? "");
  const b = slugify(linked.name ?? "");
  return Boolean(a && b && a === b);
}

function brandLinksGroup(
  company: Company,
  labels: Pick<ArticleWatchDockLabels, "brandFicha" | "brandArticles">,
): ArticleWatchDockMenuGroup {
  const item = mapCompanyToMediaCardItem(company);
  const marca = slugify(company.name);
  return {
    key: `brand-${companyKey(company)}`,
    label: item.title,
    items: [
      {
        key: `brand-ficha-${companyKey(company)}`,
        href: item.href || `/marcas/${marca}`,
        label: labels.brandFicha,
      },
      {
        key: `brand-articles-${companyKey(company)}`,
        href: articleCatalogHref(ARTICLES_PATH, { marcas: [marca] }),
        label: labels.brandArticles,
      },
    ],
  };
}

function motoGroup(
  moto: Moto,
  labels: Pick<ArticleWatchDockLabels, "motoFicha" | "motoArticles">,
): ArticleWatchDockMenuGroup {
  const item = mapMotoToMediaCardItem(moto);
  const motoId = moto.moto125Id?.trim();
  const items = [
    {
      key: `moto-ficha-${moto.documentId ?? moto.id}`,
      href: item.href || `/moto/${motoId}`,
      label: labels.motoFicha,
    },
  ];
  if (motoId) {
    items.push({
      key: `moto-articles-${moto.documentId ?? moto.id}`,
      href: articleCatalogHref(ARTICLES_PATH, { motos: [motoId] }),
      label: labels.motoArticles,
    });
  }
  return {
    key: `moto-${moto.documentId ?? moto.id}`,
    label: item.title,
    items,
  };
}

export type BuildArticleWatchDockDataInput = {
  article: Pick<
    Article,
    | "id"
    | "slug"
    | "title"
    | "youtubeLink"
    | "relatedCompanies"
    | "relatedMotos"
  >;
  labels: Pick<
    ArticleWatchDockLabels,
    "brandFicha" | "brandArticles" | "motoFicha" | "motoArticles"
  >;
};

/**
 * Server-safe builder: one brand button each, redirect-only menus (no article lists).
 */
export function buildArticleWatchDockData(
  input: BuildArticleWatchDockDataInput,
): ArticleWatchDockData | null {
  const { article, labels } = input;
  const companies = (article.relatedCompanies ?? []).filter(Boolean);
  const motos = (article.relatedMotos ?? []).filter(Boolean);
  const youtubeLink = article.youtubeLink?.trim() || null;

  const assigned = new Set<string>();
  const brands: ArticleWatchDockBrand[] = companies.map((company) => {
    const mapped = mapCompanyToMediaCardItem(company);
    const relatedMotos = motos.filter((m) => {
      const hit = motoMatchesCompany(m, company);
      if (hit) assigned.add(String(m.documentId ?? m.id));
      return hit;
    });
    return {
      key: companyKey(company),
      title: mapped.title,
      imageUrl: mapped.imageUrl ?? null,
      imageAlt: mapped.imageAlt ?? mapped.title,
      groups: [
        brandLinksGroup(company, labels),
        ...relatedMotos.map((m) => motoGroup(m, labels)),
      ],
    };
  });

  const orphans = motos.filter(
    (m) => !assigned.has(String(m.documentId ?? m.id)),
  );
  if (orphans.length) {
    if (brands.length) {
      brands[0] = {
        ...brands[0],
        groups: [
          ...brands[0].groups,
          ...orphans.map((m) => motoGroup(m, labels)),
        ],
      };
    } else {
      brands.push({
        key: "motos",
        title: orphans.map((m) => mapMotoToMediaCardItem(m).title).join(" · "),
        imageUrl: null,
        groups: orphans.map((m) => motoGroup(m, labels)),
      });
    }
  }

  if (!youtubeLink && !brands.length) return null;

  return {
    youtubeLink,
    youtubeTitle: article.title ?? article.slug,
    brands: brands.length ? brands : undefined,
    storageKey: article.slug
      ? `moto125:article-watch:${article.slug}`
      : undefined,
  };
}
