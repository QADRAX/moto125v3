import { describe, expect, it } from "vitest";
import type { Article, Company } from "@moto125/domain-types";
import {
  POPULARITY_HALF_LIFE_YEARS,
  articleRecencyWeight,
  buildCatalogPopularityIndex,
  scoreArticlesPopularity,
} from "./popularity.js";

function article(
  id: number,
  opts: { companyId?: string; date: string; visible?: boolean },
): Article {
  return {
    id,
    documentId: `a${id}`,
    slug: `slug-${id}`,
    title: `Article ${id}`,
    visible: opts.visible ?? true,
    publicationDate: opts.date,
    createdAt: opts.date,
    updatedAt: opts.date,
    coverImage: {} as Article["coverImage"],
    relatedCompanies: opts.companyId
      ? ([{ documentId: opts.companyId, name: opts.companyId }] as Company[])
      : [],
  } as Article;
}

const NOW = Date.parse("2026-09-29T12:00:00.000Z");

describe("articleRecencyWeight", () => {
  it("is ~1 for a fresh article and ~0.5 at half-life", () => {
    const fresh = article(1, { date: "2026-09-29" });
    const half = article(2, {
      date: new Date(
        NOW - POPULARITY_HALF_LIFE_YEARS * 365.25 * 24 * 60 * 60 * 1000,
      )
        .toISOString()
        .slice(0, 10),
    });
    expect(articleRecencyWeight(fresh, NOW)).toBeCloseTo(1, 2);
    expect(articleRecencyWeight(half, NOW)).toBeCloseTo(0.5, 1);
  });
});

describe("scoreArticlesPopularity / brand ranking", () => {
  it("ranks Yamaha (recent + consistent) above UM (old spike)", () => {
    const um = { documentId: "um", name: "UM" } as Company;
    const yamaha = { documentId: "yamaha", name: "Yamaha" } as Company;

    const articles = [
      // UM: many articles ~5 years ago, one year only
      article(1, { companyId: "um", date: "2021-03-01" }),
      article(2, { companyId: "um", date: "2021-05-01" }),
      article(3, { companyId: "um", date: "2021-07-01" }),
      article(4, { companyId: "um", date: "2021-09-01" }),
      article(5, { companyId: "um", date: "2021-11-01" }),
      // Yamaha: fewer but recent across several years
      article(10, { companyId: "yamaha", date: "2024-02-01" }),
      article(11, { companyId: "yamaha", date: "2025-04-01" }),
      article(12, { companyId: "yamaha", date: "2026-01-15" }),
      article(13, { companyId: "yamaha", date: "2026-06-01" }),
    ];

    const index = buildCatalogPopularityIndex(articles, {
      companies: [um, yamaha],
      now: NOW,
    });

    expect(index.byCompanyId.yamaha!).toBeGreaterThan(index.byCompanyId.um!);

    const umScore = scoreArticlesPopularity(
      articles.filter((a) =>
        a.relatedCompanies?.some((c) => c.documentId === "um"),
      ),
      NOW,
    );
    const yamahaScore = scoreArticlesPopularity(
      articles.filter((a) =>
        a.relatedCompanies?.some((c) => c.documentId === "yamaha"),
      ),
      NOW,
    );
    expect(yamahaScore.consistencyYears).toBeGreaterThan(
      umScore.consistencyYears,
    );
    expect(yamahaScore.score).toBeGreaterThan(umScore.score);
  });
});
