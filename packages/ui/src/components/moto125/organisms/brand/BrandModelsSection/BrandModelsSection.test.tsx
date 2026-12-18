import { describe, expect, it, vi } from "vitest";
import { fireEvent } from "@testing-library/react";
import type { Moto } from "@moto125/domain-types";
import { renderWithUi, screen } from "@/__test__/renderWithUi.js";
import { motoDetailFull } from "@moto125/ui-fixtures/loaders.js";
import { BrandModelsSection } from "./BrandModelsSection.js";

function moto(
  name: string,
  type: string,
  active: boolean,
  classLabel = type.split(" ")[0]!,
): Moto {
  return {
    ...motoDetailFull,
    documentId: name,
    moto125Id: name,
    modelName: name,
    fullName: name,
    active,
    motoType: {
      ...motoDetailFull.motoType!,
      documentId: type,
      name: type,
      fullName: type,
      motoClass: {
        ...motoDetailFull.motoType!.motoClass!,
        documentId: classLabel,
        name: classLabel,
      },
    },
  };
}

const range = [
  moto("PCX", "Scooter GT", true),
  moto("SH", "Scooter urbano", true),
  moto("CB", "Moto naked", true),
  moto("Varadero", "Moto trail", false),
];
const base = { includeActive: true, includeHistorical: false };

describe("BrandModelsSection", () => {
  it("shows the range on sale and filters by class", () => {
    const onPatchQuery = vi.fn();
    renderWithUi(
      <BrandModelsSection
        id="modelos"
        motos={range}
        query={base}
        onPatchQuery={onPatchQuery}
      />,
    );
    expect(
      screen.getByRole("heading", { level: 2, name: "Modelos a la venta" }),
    ).toBeInTheDocument();
    expect(screen.getAllByRole("link")).toHaveLength(3);
    expect(screen.getByRole("button", { name: /Todos/ })).toHaveAttribute(
      "aria-pressed",
      "true",
    );
    fireEvent.click(screen.getByRole("button", { name: /Scooter/ }));
    expect(onPatchQuery).toHaveBeenCalledWith({
      clases: ["scooter"],
      tipos: undefined,
    });
  });

  it("opens a class into its types, also when only the type is in the URL", () => {
    const onPatchQuery = vi.fn();
    renderWithUi(
      <BrandModelsSection
        id="modelos"
        motos={range}
        query={{ ...base, tipos: ["scooter-gt"] }}
        onPatchQuery={onPatchQuery}
      />,
    );
    expect(screen.getAllByRole("link")).toHaveLength(1);
    expect(screen.getByRole("button", { name: /Scooter/ })).toHaveAttribute(
      "aria-pressed",
      "true",
    );
    expect(screen.getByRole("button", { name: /^GT/ })).toHaveAttribute(
      "aria-pressed",
      "true",
    );
    fireEvent.click(screen.getByRole("button", { name: /^Urbano/ }));
    expect(onPatchQuery).toHaveBeenCalledWith({ tipos: ["scooter-urbano"] });
  });

  it("reveals discontinued models in their own group", () => {
    const onPatchQuery = vi.fn();
    const { rerender } = renderWithUi(
      <BrandModelsSection
        id="modelos"
        motos={range}
        query={base}
        onPatchQuery={onPatchQuery}
      />,
    );
    const toggle = screen.getByRole("button", { name: /Descatalogados/ });
    expect(toggle).toHaveAttribute("aria-pressed", "false");
    fireEvent.click(toggle);
    const patch = onPatchQuery.mock.calls[0]![0];
    expect(patch).toMatchObject({
      includeActive: true,
      includeHistorical: true,
    });

    rerender(
      <BrandModelsSection
        id="modelos"
        motos={range}
        query={{ ...base, ...patch }}
        onPatchQuery={onPatchQuery}
      />,
    );
    expect(
      screen.getByRole("heading", { level: 3, name: "Modelos descatalogados" }),
    ).toBeInTheDocument();
    expect(screen.getAllByRole("link")).toHaveLength(4);
  });

  it("shows past models when the brand has nothing on sale", () => {
    renderWithUi(
      <BrandModelsSection
        id="modelos"
        motos={[range[3]!]}
        query={base}
        onPatchQuery={() => {}}
      />,
    );
    expect(
      screen.getByRole("heading", { level: 2, name: "Modelos descatalogados" }),
    ).toBeInTheDocument();
    expect(
      screen.queryByRole("button", { name: /Descatalogados/ }),
    ).not.toBeInTheDocument();
  });

  it("offers a way out of filters inherited from another page", () => {
    const onPatchQuery = vi.fn();
    renderWithUi(
      <BrandModelsSection
        id="modelos"
        motos={range}
        query={{ ...base, yearMin: 2999 }}
        onPatchQuery={onPatchQuery}
      />,
    );
    expect(screen.queryAllByRole("link")).toHaveLength(0);
    fireEvent.click(
      screen.getAllByRole("button", { name: "Limpiar filtros" })[0]!,
    );
    expect(onPatchQuery.mock.calls[0]![0]).toHaveProperty("yearMin", undefined);
  });
});
