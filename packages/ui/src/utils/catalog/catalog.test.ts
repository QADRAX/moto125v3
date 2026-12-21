import { describe, expect, it } from "vitest";
import type { Article, Moto } from "@moto125/domain-types";
import {
  filterMotos,
  filterArticles,
  parseMotoCatalogSearchParams,
  serializeMotoCatalogQuery,
  buildMotoFacetOptions,
  buildArticleFacetOptions,
  buildTaxonomyNavFacets,
  buildCatalogIconIndex,
  motoCatalogHref,
  toggleFacetValue,
  findMotoGenerations,
  parseArticleCatalogSearchParams,
  serializeArticleCatalogQuery,
} from "./index.js";

function moto(
  partial: Partial<Moto> & Pick<Moto, "documentId" | "modelName" | "moto125Id">,
): Moto {
  return {
    id: 1,
    active: true,
    createdAt: "",
    updatedAt: "",
    ...partial,
  };
}

function article(
  partial: Partial<Article> & Pick<Article, "documentId" | "slug">,
): Article {
  return {
    id: 1,
    visible: true,
    coverImage: {} as Article["coverImage"],
    createdAt: "",
    updatedAt: "",
    ...partial,
  };
}

describe("filterMotos", () => {
  const list: Moto[] = [
    moto({
      documentId: "1",
      moto125Id: "m1",
      modelName: "NMAX",
      fullName: "Yamaha NMAX 125",
      active: true,
      year: 2024,
      normativa: "Euro 5",
      engineType: "combustión",
      company: {
        id: 1,
        documentId: "c1",
        name: "Yamaha",
        active: true,
        createdAt: "",
        updatedAt: "",
      },
      motoType: {
        id: 1,
        documentId: "t1",
        name: "GT",
        fullName: "Scooter GT",
        createdAt: "",
        updatedAt: "",
        motoClass: {
          id: 1,
          documentId: "cl1",
          name: "Scooter",
          createdAt: "",
          updatedAt: "",
        },
      },
    }),
    moto({
      documentId: "2",
      moto125Id: "m2",
      modelName: "NMAX",
      fullName: "Yamaha NMAX 125",
      active: false,
      year: 2018,
      normativa: "Euro 4",
      engineType: "combustión",
      company: {
        id: 1,
        documentId: "c1",
        name: "Yamaha",
        active: true,
        createdAt: "",
        updatedAt: "",
      },
    }),
    moto({
      documentId: "3",
      moto125Id: "m3",
      modelName: "PCX",
      active: true,
      year: 2023,
      normativa: "Euro 5",
      engineType: "combustión",
      company: {
        id: 2,
        documentId: "c2",
        name: "Honda",
        active: true,
        createdAt: "",
        updatedAt: "",
      },
    }),
  ];

  it("defaults to active only", () => {
    const result = filterMotos(list, { activeOnly: true });
    expect(result.map((m) => m.documentId)).toEqual(["1", "3"]);
  });

  it("includes historical when includeHistorical true", () => {
    const result = filterMotos(list, {
      includeActive: true,
      includeHistorical: true,
    });
    expect(result).toHaveLength(3);
  });

  it("excludes electric when filtering by combustion euro powertrain", () => {
    const withElectric: Moto[] = [
      ...list,
      moto({
        documentId: "e1",
        moto125Id: "me1",
        modelName: "E-Bike",
        active: true,
        engineType: "eléctrico",
        normativa: null as unknown as Moto["normativa"],
        company: {
          id: 1,
          documentId: "c1",
          name: "Yamaha",
          active: true,
          createdAt: "",
          updatedAt: "",
        },
      }),
    ];
    const result = filterMotos(withElectric, {
      includeActive: true,
      powertrain: ["combustion:Euro 5"],
    });
    expect(result.map((m) => m.documentId)).toEqual(["1", "3"]);
  });

  it("filters by marca slug and powertrain", () => {
    const result = filterMotos(list, {
      includeActive: true,
      marcas: ["yamaha"],
      powertrain: ["combustion:Euro 5"],
    });
    expect(result.map((m) => m.documentId)).toEqual(["1"]);
  });

  it("allows deselecting solo en tiendas (both off = all)", () => {
    const result = filterMotos(list, {
      includeActive: false,
      includeHistorical: false,
    });
    expect(result).toHaveLength(3);
  });

  it("filters by text query", () => {
    const result = filterMotos(list, { activeOnly: true, q: "pcx" });
    expect(result.map((m) => m.documentId)).toEqual(["3"]);
  });
});

describe("parse/serialize moto search params", () => {
  it("treats missing active as activeOnly true", () => {
    const q = parseMotoCatalogSearchParams({});
    expect(q.activeOnly).toBe(true);
  });

  it("parses hist=1 as include historical", () => {
    const q = parseMotoCatalogSearchParams({ hist: "1", marca: "yamaha" });
    expect(q.includeHistorical).toBe(true);
    expect(q.includeActive).toBe(true);
    expect(q.activeOnly).toBe(false);
    expect(q.marcas).toEqual(["yamaha"]);
  });

  it("parses legacy active=0 as include historical", () => {
    const q = parseMotoCatalogSearchParams({ active: "0" });
    expect(q.includeHistorical).toBe(true);
    expect(q.includeActive).toBe(true);
  });

  it("round-trips non-default filters", () => {
    const q = parseMotoCatalogSearchParams({
      hist: "1",
      q: "nmax",
      marca: "yamaha,honda",
      motor: "combustion:Euro 5,electrico",
      yearMin: "2020",
    });
    const ser = serializeMotoCatalogQuery(q);
    expect(ser.hist).toBe("1");
    expect(ser.q).toBe("nmax");
    expect(ser.marca).toBe("yamaha,honda");
    expect(ser.motor).toBe("combustion:Euro 5,electrico");
    expect(ser.yearMin).toBe("2020");
  });

  it("maps legacy normativa+engine to coarse powertrain", () => {
    const q = parseMotoCatalogSearchParams({
      normativa: "Euro 5",
      engine: "eléctrico",
    });
    expect(q.powertrain).toEqual(
      expect.arrayContaining(["combustion", "electrico"]),
    );
  });

  it("omits hist by default in serialize", () => {
    const ser = serializeMotoCatalogQuery({
      includeActive: true,
      includeHistorical: false,
      q: "x",
    });
    expect(ser.hist).toBeUndefined();
    expect(ser.q).toBe("x");
  });

  it("builds href", () => {
    expect(
      motoCatalogHref("/motos/scooter/gt", {
        activeOnly: true,
        marcas: ["yamaha"],
      }),
    ).toBe("/motos/scooter/gt?marca=yamaha");
  });
});

describe("buildMotoFacetOptions", () => {
  it("returns counts", () => {
    const list: Moto[] = [
      moto({
        documentId: "1",
        moto125Id: "m1",
        modelName: "A",
        active: true,
        company: {
          id: 1,
          documentId: "c1",
          name: "Yamaha",
          active: true,
          createdAt: "",
          updatedAt: "",
        },
      }),
      moto({
        documentId: "2",
        moto125Id: "m2",
        modelName: "B",
        active: false,
        company: {
          id: 2,
          documentId: "c2",
          name: "Honda",
          active: true,
          createdAt: "",
          updatedAt: "",
        },
      }),
    ];
    const facets = buildMotoFacetOptions(list, { activeOnly: true });
    expect(facets.activeCount).toBe(1);
    expect(facets.inactiveCount).toBe(1);
    expect(facets.resultCount).toBe(1);
    expect(facets.marcas.map((m) => m.value)).toContain("yamaha");
    expect(facets.prices).toEqual([]);
  });
});

describe("toggleFacetValue", () => {
  it("adds and removes", () => {
    expect(toggleFacetValue(undefined, "a")).toEqual(["a"]);
    expect(toggleFacetValue(["a"], "b")).toEqual(["a", "b"]);
    expect(toggleFacetValue(["a", "b"], "a")).toEqual(["b"]);
    expect(toggleFacetValue(["a"], "a")).toBeUndefined();
  });
});

describe("findMotoGenerations", () => {
  it("finds same modelName + company", () => {
    const current = moto({
      documentId: "1",
      moto125Id: "m1",
      modelName: "NMAX",
      active: true,
      year: 2024,
      company: {
        id: 1,
        documentId: "c1",
        name: "Yamaha",
        active: true,
        createdAt: "",
        updatedAt: "",
      },
    });
    const older = moto({
      documentId: "2",
      moto125Id: "m2",
      modelName: "NMAX",
      active: false,
      year: 2018,
      company: {
        id: 1,
        documentId: "c1",
        name: "Yamaha",
        active: true,
        createdAt: "",
        updatedAt: "",
      },
    });
    const other = moto({
      documentId: "3",
      moto125Id: "m3",
      modelName: "PCX",
      active: true,
      company: {
        id: 1,
        documentId: "c1",
        name: "Yamaha",
        active: true,
        createdAt: "",
        updatedAt: "",
      },
    });
    const gens = findMotoGenerations([current, older, other], current);
    expect(gens.map((m) => m.documentId)).toEqual(["2"]);
  });
});

describe("filterArticles", () => {
  it("excludes invisible and filters by marca", () => {
    const list: Article[] = [
      article({
        documentId: "a1",
        slug: "one",
        title: "Prueba Yamaha",
        visible: true,
        publicationDate: "2024-01-01",
        relatedCompanies: [
          {
            id: 1,
            documentId: "c1",
            name: "Yamaha",
            active: true,
            createdAt: "",
            updatedAt: "",
          },
        ],
      }),
      article({
        documentId: "a2",
        slug: "hidden",
        title: "Hidden",
        visible: false,
      }),
    ];
    const result = filterArticles(list, { marcas: ["yamaha"] });
    expect(result.map((a) => a.documentId)).toEqual(["a1"]);
  });
});

describe("articles by type of moto and by moto", () => {
  const ref = (id: string, brand: string, type: string) =>
    ({
      moto125Id: id,
      fullName: `${brand} ${id}`,
      company: { name: brand },
      motoType: { name: type },
    }) as unknown as Moto;
  const list: Article[] = [
    article({
      documentId: "naked",
      slug: "naked",
      relatedCompanies: [
        { name: "Yamaha" },
        { name: "Honda" },
      ] as Article["relatedCompanies"],
      relatedMotos: [
        ref("1", "Yamaha", "Moto naked"),
        ref("2", "Honda", "Moto naked"),
      ],
    }),
    article({
      documentId: "scooter",
      slug: "scooter",
      relatedMotos: [ref("3", "Honda", "Scooter urbano")],
    }),
    article({ documentId: "none", slug: "none" }),
  ];
  const ids = (query: Parameters<typeof filterArticles>[1]) =>
    filterArticles(list, query).map((a) => a.documentId);

  it("filters by the type of the motos the article is about", () => {
    expect(ids({ tiposMoto: ["moto-naked"] })).toEqual(["naked"]);
    expect(ids({ tiposMoto: ["moto-naked", "scooter-urbano"] })).toEqual([
      "naked",
      "scooter",
    ]);
  });

  it("offers the types, and the motos without choosing a brand first", () => {
    const facets = buildArticleFacetOptions(list, {});
    expect(facets.tiposMoto.map((o) => [o.value, o.count])).toEqual([
      ["moto-naked", 1],
      ["scooter-urbano", 1],
    ]);
    expect(facets.motos.map((o) => o.value)).toEqual(["2", "3", "1"]);
  });

  it("offers only the motos of the brands and types chosen", () => {
    expect(
      buildArticleFacetOptions(list, { tiposMoto: ["moto-naked"] }).motos.map(
        (o) => o.value,
      ),
    ).toEqual(["2", "1"]);
    expect(
      buildArticleFacetOptions(list, {
        marcas: ["honda"],
        tiposMoto: ["moto-naked"],
      }).motos.map((o) => o.value),
    ).toEqual(["2"]);
  });

  it("filters by the class of the motos, kept in the URL", () => {
    const withClass: Article[] = list.map((item) => ({
      ...item,
      relatedMotos: item.relatedMotos?.map((m) => ({
        ...m,
        motoType: {
          ...m.motoType,
          motoClass: {
            name: m.motoType?.name?.startsWith("Scooter") ? "Scooter" : "Moto",
          },
        },
      })) as Article["relatedMotos"],
    }));
    expect(
      filterArticles(withClass, { clasesMoto: ["scooter"] }).map(
        (x) => x.documentId,
      ),
    ).toEqual(["scooter"]);
    expect(
      buildArticleFacetOptions(withClass, {}).clasesMoto.map((o) => o.value),
    ).toEqual(["moto", "scooter"]);
    expect(
      serializeArticleCatalogQuery(
        parseArticleCatalogSearchParams({ claseMoto: "scooter" }),
      ),
    ).toEqual({ claseMoto: "scooter" });
  });

  it("keeps the type in the URL", () => {
    const query = parseArticleCatalogSearchParams({ tipoMoto: "moto-naked" });
    expect(query.tiposMoto).toEqual(["moto-naked"]);
    expect(serializeArticleCatalogQuery(query)).toEqual({
      tipoMoto: "moto-naked",
    });
  });
});

describe("facet icon enrichment", () => {
  it("fills taxonomy marca iconUrls from catalog index when nested company media is missing", () => {
    const list: Moto[] = [
      moto({
        documentId: "1",
        moto125Id: "m1",
        modelName: "A",
        active: true,
        company: {
          id: 1,
          documentId: "c1",
          name: "Yamaha",
          active: true,
          createdAt: "",
          updatedAt: "",
        },
      }),
    ];
    const icons = buildCatalogIconIndex({
      companies: [
        {
          id: 1,
          documentId: "c1",
          name: "Yamaha",
          active: true,
          createdAt: "",
          updatedAt: "",
          image: { url: "https://cdn.example/yamaha.png" },
        },
      ],
    });
    const facets = buildTaxonomyNavFacets(list, {}, icons);
    expect(facets.marcas.find((o) => o.value === "yamaha")?.iconUrl).toBe(
      "https://cdn.example/yamaha.png",
    );
  });

  it("fills article marca iconUrls from catalog index when relatedCompanies lack images", () => {
    const list: Article[] = [
      article({
        documentId: "a1",
        slug: "one",
        title: "Prueba Yamaha",
        visible: true,
        publicationDate: "2024-01-01",
        relatedCompanies: [
          {
            id: 1,
            documentId: "c1",
            name: "Yamaha",
            active: true,
            createdAt: "",
            updatedAt: "",
          },
        ],
      }),
    ];
    const icons = buildCatalogIconIndex({
      companies: [
        {
          id: 1,
          documentId: "c1",
          name: "Yamaha",
          active: true,
          createdAt: "",
          updatedAt: "",
          image: { url: "https://cdn.example/yamaha.png" },
        },
      ],
    });
    const facets = buildArticleFacetOptions(list, {}, icons);
    expect(facets.marcas.find((o) => o.value === "yamaha")?.iconUrl).toBe(
      "https://cdn.example/yamaha.png",
    );
  });
});
