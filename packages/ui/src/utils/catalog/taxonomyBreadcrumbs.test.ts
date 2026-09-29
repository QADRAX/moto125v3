import { describe, expect, it } from "vitest";
import {
  buildMotoDetailTrail,
  buildMotosByTypeTrail,
  buildMotosClassesTrail,
  buildMotosTypesTrail,
  taxonomyTypeCrumbLabel,
} from "./taxonomyBreadcrumbs.js";

describe("taxonomyTypeCrumbLabel", () => {
  it("strips a leading class name from fullName", () => {
    expect(
      taxonomyTypeCrumbLabel(
        { name: "urbano-retro", fullName: "Scooter urbano retro" },
        "Scooter",
      ),
    ).toBe("Urbano retro");
  });

  it("strips class from Moto types", () => {
    expect(
      taxonomyTypeCrumbLabel(
        { name: "deportiva", fullName: "Moto deportiva" },
        "Moto",
      ),
    ).toBe("Deportiva");
  });

  it("keeps the raw label when nothing to strip", () => {
    expect(
      taxonomyTypeCrumbLabel({ fullName: "Custom" }, "Scooter"),
    ).toBe("Custom");
  });
});

describe("buildMotosTaxonomy trails", () => {
  const copy = { classes: "Clases de moto" };

  it("keeps the hub only on the class picker", () => {
    expect(buildMotosClassesTrail(copy)).toEqual([
      { label: "Clases de moto" },
    ]);
  });

  it("shows only the resolved class on the type picker", () => {
    expect(
      buildMotosTypesTrail({
        className: "Scooter",
        hrefQuery: { q: "a" },
      }),
    ).toEqual([{ label: "Scooter" }]);
  });

  it("starts at the resolved class on the model list", () => {
    expect(
      buildMotosByTypeTrail({
        className: "Moto",
        classSlug: "moto",
        type: { name: "deportiva", fullName: "Moto deportiva" },
      }),
    ).toEqual([
      { label: "Moto", href: "/motos/moto" },
      { label: "Deportiva" },
    ]);
  });

  it("builds a detail trail without the classes hub", () => {
    expect(
      buildMotoDetailTrail({
        className: "Scooter",
        type: { name: "aventura", fullName: "Scooter aventura" },
        brandName: "SYM",
        brandHref: "/marcas/sym",
        motoLabel: "SYM ADX 125",
      }),
    ).toEqual([
      { label: "Scooter", href: "/motos/scooter" },
      { label: "Aventura", href: "/motos/scooter/aventura" },
      { label: "SYM", href: "/marcas/sym" },
      { label: "SYM ADX 125" },
    ]);
  });
});
