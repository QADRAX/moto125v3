import type {
  Article,
  Company,
  Moto,
  MotoClass,
  MotoType,
} from "@moto125/domain-types";
import mirrorJson from "@moto125/ui-fixtures-mirror";

/**
 * Content-cache snapshot shape (same as `apps/moto125-ui/.cache/mirror.json`).
 * Resolved via Vite alias `@moto125/ui-fixtures-mirror`
 * (`fixtures/mirror.json` if present, else `mirror.min.json`).
 */
export type FixturesMirror = {
  version?: string;
  generatedAt: string;
  data: {
    articles: Article[];
    motos: Moto[];
    companies: Company[];
    taxonomies?: {
      articleTypes?: unknown[];
      motoTypes?: unknown[];
      motoClasses?: unknown[];
    };
    pages?: Record<string, unknown>;
    config?: unknown;
  };
};

export type ListArticlesOpts = {
  /** Only articles with at least one content block. */
  withContent?: boolean;
  /** Only articles with a cover image. */
  withCover?: boolean;
  /** Match `articleType.name` (e.g. `PRUEBAS`). */
  type?: string;
  limit?: number;
};

export type ListMotosOpts = {
  activeOnly?: boolean;
  companyName?: string;
  /** Match `motoType.name` or `motoType.fullName` (case-insensitive). */
  typeName?: string;
  /** Match `motoType.documentId`. */
  motoTypeId?: string;
  limit?: number;
};

export type ListCompaniesOpts = {
  activeOnly?: boolean;
  withImage?: boolean;
  limit?: number;
};

export const mirror = mirrorJson as FixturesMirror;

export const mirrorArticles = mirror.data.articles;
export const mirrorCompanies = mirror.data.companies;
export const mirrorMotoClasses = (mirror.data.taxonomies?.motoClasses ??
  []) as MotoClass[];
export const mirrorMotoTypes = (mirror.data.taxonomies?.motoTypes ??
  []) as MotoType[];

/** Raw motos from mirror (nested media often empty). */
const mirrorMotosRaw = mirror.data.motos;

function hydrateMotos(list: Moto[]): Moto[] {
  const companyById = new Map(
    mirrorCompanies.map((c) => [c.documentId, c] as const),
  );
  const typeById = new Map(
    mirrorMotoTypes.map((t) => [t.documentId, t] as const),
  );
  const classById = new Map(
    mirrorMotoClasses.map((c) => [c.documentId, c] as const),
  );

  return list.map((m) => {
    const companyFull = m.company
      ? companyById.get(m.company.documentId)
      : undefined;
    const typeFull = m.motoType
      ? typeById.get(m.motoType.documentId)
      : undefined;
    const classFull = m.motoType?.motoClass
      ? classById.get(m.motoType.motoClass.documentId) ??
        typeFull?.motoClass
      : typeFull?.motoClass;

    return {
      ...m,
      company: m.company
        ? {
            ...m.company,
            ...(companyFull ?? null),
            image: m.company.image?.url
              ? m.company.image
              : companyFull?.image ?? m.company.image,
          }
        : m.company,
      motoType: m.motoType
        ? {
            ...m.motoType,
            ...(typeFull
              ? {
                  name: m.motoType.name ?? typeFull.name,
                  fullName: m.motoType.fullName ?? typeFull.fullName,
                }
              : null),
            image: m.motoType.image?.url
              ? m.motoType.image
              : typeFull?.image ?? m.motoType.image,
            motoClass: m.motoType.motoClass
              ? {
                  ...m.motoType.motoClass,
                  image: m.motoType.motoClass.image?.url
                    ? m.motoType.motoClass.image
                    : classFull?.image ?? m.motoType.motoClass.image,
                }
              : classFull
                ? { ...classFull }
                : m.motoType.motoClass,
          }
        : m.motoType,
    };
  });
}

/** Motos with company / type / class images joined from taxonomies. */
export const mirrorMotos = hydrateMotos(mirrorMotosRaw);
export function listMotoClasses(): MotoClass[] {
  return mirrorMotoClasses;
}

export function listMotoTypes(opts?: { className?: string }): MotoType[] {
  let list = mirrorMotoTypes;
  if (opts?.className) {
    const needle = opts.className.toLowerCase();
    list = list.filter(
      (t) => (t.motoClass?.name ?? "").toLowerCase() === needle,
    );
  }
  return list;
}

/** Count motos per motoClass documentId. */
export function countMotosByClass(): Record<string, number> {
  const counts: Record<string, number> = {};
  for (const m of mirrorMotos) {
    const id = m.motoType?.motoClass?.documentId;
    if (!id) continue;
    counts[id] = (counts[id] ?? 0) + 1;
  }
  return counts;
}

/** Count motos per motoType documentId. */
export function countMotosByType(): Record<string, number> {
  const counts: Record<string, number> = {};
  for (const m of mirrorMotos) {
    const id = m.motoType?.documentId;
    if (!id) continue;
    counts[id] = (counts[id] ?? 0) + 1;
  }
  return counts;
}

function requireEntity<T>(
  hit: T | undefined,
  label: string,
): T {
  if (!hit) {
    throw new Error(`[@moto125/ui-fixtures] ${label}`);
  }
  return hit;
}

export function getArticleBySlug(slug: string): Article | undefined {
  return mirrorArticles.find((a) => a.slug === slug);
}

export function requireArticleBySlug(slug: string): Article {
  return requireEntity(
    getArticleBySlug(slug),
    `article slug not found: ${slug}`,
  );
}

export function getMotoByMoto125Id(moto125Id: string): Moto | undefined {
  return mirrorMotos.find((m) => String(m.moto125Id) === String(moto125Id));
}

export function getMotoById(id: number): Moto | undefined {
  return mirrorMotos.find((m) => m.id === id);
}

export function requireMotoByMoto125Id(moto125Id: string): Moto {
  return requireEntity(
    getMotoByMoto125Id(moto125Id),
    `moto moto125Id not found: ${moto125Id}`,
  );
}

export function getCompanyByName(name: string): Company | undefined {
  return mirrorCompanies.find((c) => c.name === name);
}

export function getCompanyById(id: number): Company | undefined {
  return mirrorCompanies.find((c) => c.id === id);
}

export function requireCompanyByName(name: string): Company {
  return requireEntity(
    getCompanyByName(name),
    `company name not found: ${name}`,
  );
}

/** Stable key for Storybook moto selects (`moto125Id` when present). */
export function motoFixtureKey(moto: Moto): string {
  return moto.moto125Id != null && String(moto.moto125Id) !== ""
    ? String(moto.moto125Id)
    : `id:${moto.id}`;
}

export function getMotoByFixtureKey(key: string): Moto | undefined {
  if (key.startsWith("id:")) {
    return getMotoById(Number(key.slice(3)));
  }
  return getMotoByMoto125Id(key);
}

export function requireMotoByFixtureKey(key: string): Moto {
  return requireEntity(
    getMotoByFixtureKey(key),
    `moto key not found: ${key}`,
  );
}

export function listArticles(opts: ListArticlesOpts = {}): Article[] {
  let list = mirrorArticles;
  if (opts.withCover) list = list.filter((a) => Boolean(a.coverImage));
  if (opts.withContent) list = list.filter((a) => (a.content?.length ?? 0) > 0);
  if (opts.type) {
    list = list.filter((a) => a.articleType?.name === opts.type);
  }
  if (opts.limit != null) list = list.slice(0, opts.limit);
  return list;
}

export type ArticleBodyImage = {
  src: string;
  alt: string;
  articleSlug: string;
  articleTitle: string;
};

const MD_IMAGE_RE = /!\[([^\]]*)\]\((https?:[^)\s]+)\)/g;

/**
 * Collect markdown images from article text-content blocks (body), not covers.
 * Useful for reveal demos with varied intrinsic sizes.
 */
export function listArticleBodyImages(
  opts: { limit?: number } = {},
): ArticleBodyImage[] {
  const out: ArticleBodyImage[] = [];
  const seen = new Set<string>();

  for (const article of listArticles({ withContent: true })) {
    for (const block of article.content ?? []) {
      if (block.__component !== "article-content.text-content") continue;
      const text = block.Text ?? "";
      MD_IMAGE_RE.lastIndex = 0;
      let match: RegExpExecArray | null;
      while ((match = MD_IMAGE_RE.exec(text)) !== null) {
        const src = match[2]!;
        if (seen.has(src)) continue;
        seen.add(src);
        out.push({
          src,
          alt: match[1] || article.title || article.slug,
          articleSlug: article.slug,
          articleTitle: article.title ?? article.slug,
        });
        if (opts.limit != null && out.length >= opts.limit) return out;
      }
    }
  }

  return out;
}

/** Pick a random body image, optionally different from `exceptSrc`. */
export function pickRandomArticleBodyImage(
  exceptSrc?: string,
): ArticleBodyImage | null {
  const pool = listArticleBodyImages().filter((img) => img.src !== exceptSrc);
  if (pool.length === 0) return listArticleBodyImages()[0] ?? null;
  return pool[Math.floor(Math.random() * pool.length)] ?? null;
}

export function listMotos(opts: ListMotosOpts = {}): Moto[] {
  let list = mirrorMotos;
  if (opts.activeOnly !== false) {
    list = list.filter((m) => m.active !== false);
  }
  if (opts.companyName) {
    list = list.filter((m) => m.company?.name === opts.companyName);
  }
  if (opts.motoTypeId) {
    list = list.filter((m) => m.motoType?.documentId === opts.motoTypeId);
  }
  if (opts.typeName) {
    const needle = opts.typeName.toLowerCase();
    list = list.filter((m) => {
      const n = (m.motoType?.name ?? "").toLowerCase();
      const f = (m.motoType?.fullName ?? "").toLowerCase();
      return n === needle || f === needle;
    });
  }
  if (opts.limit != null) list = list.slice(0, opts.limit);
  return list;
}

export function listCompanies(opts: ListCompaniesOpts = {}): Company[] {
  let list = mirrorCompanies;
  if (opts.activeOnly !== false) {
    list = list.filter((c) => c.active !== false);
  }
  if (opts.withImage) list = list.filter((c) => Boolean(c.image));
  if (opts.limit != null) list = list.slice(0, opts.limit);
  return list;
}

function firstArticle(...candidates: Array<Article | undefined>): Article {
  return requireEntity(
    candidates.find(Boolean),
    "no articles in mirror — add fixtures/mirror.min.json or fixtures/mirror.json",
  );
}

function firstMoto(...candidates: Array<Moto | undefined>): Moto {
  return requireEntity(candidates.find(Boolean), "no motos in mirror");
}

function firstCompany(...candidates: Array<Company | undefined>): Company {
  return requireEntity(candidates.find(Boolean), "no companies in mirror");
}

/** Default hero sample (tests / initial story args). */
export const articleFeaturedHero = firstArticle(
  getArticleBySlug("prueba-scooter-polivalente-compacto-zontes-125x"),
  mirrorArticles.find((a) => Boolean(a.coverImage)),
  mirrorArticles[0],
);

/** Default detail sample with body blocks when available. */
export const articleDetailFullData = firstArticle(
  getArticleBySlug("728-comparativa-3-scooters-kymco"),
  mirrorArticles.find((a) => (a.content?.length ?? 0) > 0),
  articleFeaturedHero,
);

/** @deprecated Prefer `listArticles({ limit })` in stories. */
export const articlesCardGrid: Article[] = listArticles({
  withCover: true,
  limit: 12,
});

export const motoDetailFull = firstMoto(
  getMotoByMoto125Id("1160"),
  mirrorMotos.find((m) => m.active !== false),
  mirrorMotos[0],
);

/** @deprecated Prefer `listMotos({ limit })` in stories. */
export const motosGridSample: Moto[] = listMotos({ limit: 12 });

export const brandDetailFull = firstCompany(
  getCompanyById(motoDetailFull.company?.id ?? -1),
  getCompanyByName(motoDetailFull.company?.name ?? ""),
  mirrorCompanies.find((c) => c.active !== false && Boolean(c.image)),
  mirrorCompanies[0],
);

/** @deprecated Prefer `listCompanies({ limit })` in stories. */
export const brandsGridSample: Company[] = listCompanies({
  withImage: true,
  limit: 12,
});
