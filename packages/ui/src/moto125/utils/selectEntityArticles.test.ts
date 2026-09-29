import { describe, expect, it } from "vitest";
import type { Article, Company, Moto } from "@moto125/domain-types";
import {
  selectArticlesForCompany,
  selectArticlesForMoto,
} from "./selectEntityArticles.js";

function article(
  id: number,
  opts: {
    companies?: string[];
    motos?: string[];
    visible?: boolean;
    date?: string;
  } = {},
): Article {
  return {
    id,
    documentId: `a${id}`,
    slug: `slug-${id}`,
    title: `Article ${id}`,
    visible: opts.visible ?? true,
    publicationDate: opts.date ?? `2024-0${(id % 9) + 1}-01`,
    createdAt: "2024-01-01",
    updatedAt: "2024-01-01",
    coverImage: {} as Article["coverImage"],
    relatedCompanies: (opts.companies ?? []).map(
      (documentId) => ({ documentId, name: documentId }) as Company,
    ),
    relatedMotos: (opts.motos ?? []).map(
      (moto125Id) =>
        ({ documentId: moto125Id, moto125Id }) as Moto,
    ),
  } as Article;
}

describe("selectArticlesForCompany", () => {
  const company = { documentId: "honda", name: "Honda" };

  it("picks visible articles linked to the company", () => {
    const all = [
      article(1, { companies: ["honda"], date: "2024-03-01" }),
      article(2, { companies: ["yamaha"], date: "2024-04-01" }),
      article(3, { companies: ["honda"], date: "2024-05-01" }),
      article(4, { companies: ["honda"], visible: false }),
    ];
    const picked = selectArticlesForCompany(all, company);
    expect(picked.map((a) => a.documentId)).toEqual(["a3", "a1"]);
  });

  it("merges embedded company.articles and respects limit", () => {
    const embedded = [article(9, { date: "2024-06-01" })];
    const all = [article(1, { companies: ["honda"], date: "2024-01-01" })];
    const picked = selectArticlesForCompany(all, company, {
      embedded,
      limit: 1,
    });
    expect(picked.map((a) => a.documentId)).toEqual(["a9"]);
  });
});

describe("selectArticlesForMoto", () => {
  const moto = { documentId: "m1", moto125Id: "m1234" };

  it("picks articles linked by moto125Id or documentId", () => {
    const all = [
      article(1, { motos: ["m1234"], date: "2024-02-01" }),
      article(2, { motos: ["other"], date: "2024-03-01" }),
      article(3, { motos: ["m1"], date: "2024-04-01" }),
    ];
    const picked = selectArticlesForMoto(all, moto);
    expect(picked.map((a) => a.documentId)).toEqual(["a3", "a1"]);
  });
});
