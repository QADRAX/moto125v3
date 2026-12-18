import { describe, expect, it } from "vitest";
import type { Company, Moto, MotoClass, MotoType } from "@moto125/domain-types";
import {
  buildBrandFacetOptions,
  buildBrandListItems,
  buildCatalogIconIndex,
  countBrandFiltersBadge,
  filterBrandListItems,
  parseBrandCatalogSearchParams,
  serializeBrandCatalogQuery,
} from "./index.js";

function company(id: string, name: string): Company {
  return { documentId: id, name } as Company;
}

function moto(id: string, companyId: string, active: boolean): Moto {
  return {
    documentId: id,
    active,
    company: { documentId: companyId, name: companyId } as Company,
  } as Moto;
}

describe("brand catalog availability", () => {
  const companies = [
    company("c-active", "Honda"),
    company("c-hist", "Derbi"),
    company("c-empty", "Ghost"),
  ];
  const motos = [
    moto("m1", "c-active", true),
    moto("m2", "c-active", false),
    moto("m3", "c-hist", false),
  ];

  it("defaults to brands with active motos only", () => {
    const items = buildBrandListItems(companies, motos);
    const filtered = filterBrandListItems(items, {}, motos);
    expect(filtered.map((i) => i.company.documentId)).toEqual(["c-active"]);
  });

  it("includes historical-only brands when includeHistorical", () => {
    const items = buildBrandListItems(companies, motos);
    const filtered = filterBrandListItems(
      items,
      { includeHistorical: true },
      motos,
    );
    expect(filtered.map((i) => i.company.documentId).sort()).toEqual([
      "c-active",
      "c-hist",
    ]);
  });

  it("reports historicalOnlyCount for the discontinued toggle", () => {
    const items = buildBrandListItems(companies, motos);
    const facets = buildBrandFacetOptions(items, {}, motos);
    expect(facets.historicalOnlyCount).toBe(1);
    expect(facets.resultCount).toBe(1);
  });

  it("round-trips hist=1 in brand search params", () => {
    const serialized = serializeBrandCatalogQuery({ includeHistorical: true });
    expect(serialized.hist).toBe("1");
    const parsed = parseBrandCatalogSearchParams(serialized);
    expect(parsed.includeHistorical).toBe(true);
    expect(parsed.withActiveMotos).toBe(true);
  });

  it("omits hist from default brand query", () => {
    expect(serializeBrandCatalogQuery({})).toEqual({});
  });

  it("counts includeHistorical in the filters badge", () => {
    expect(countBrandFiltersBadge({})).toBe(0);
    expect(countBrandFiltersBadge({ includeHistorical: true })).toBe(1);
    expect(
      countBrandFiltersBadge({ includeHistorical: true, tipos: ["scooter"] }),
    ).toBe(2);
  });

  it("enriches tipo/clase iconUrls from catalog index when nested media is missing", () => {
    const companies = [company("c1", "Honda")];
    const motos = [
      {
        documentId: "m1",
        active: true,
        company: { documentId: "c1", name: "Honda" },
        motoType: {
          documentId: "t1",
          name: "GT",
          fullName: "Scooter GT",
          motoClass: { documentId: "cl1", name: "Scooter" },
        },
      } as Moto,
    ];
    const items = buildBrandListItems(companies, motos);
    const icons = buildCatalogIconIndex({
      motoTypes: [
        {
          documentId: "t1",
          name: "GT",
          fullName: "Scooter GT",
          image: { url: "https://cdn.example/gt.png" },
          motoClass: {
            documentId: "cl1",
            name: "Scooter",
            image: { url: "https://cdn.example/scooter.png" },
          },
        } as MotoType,
      ],
      motoClasses: [
        {
          documentId: "cl1",
          name: "Scooter",
          image: { url: "https://cdn.example/scooter.png" },
        } as MotoClass,
      ],
    });
    const facets = buildBrandFacetOptions(items, {}, motos, icons);
    expect(facets.tipos.find((o) => o.value === "gt")?.iconUrl).toBe(
      "https://cdn.example/gt.png",
    );
    expect(facets.clases.find((o) => o.value === "scooter")?.iconUrl).toBe(
      "https://cdn.example/scooter.png",
    );
  });
});
