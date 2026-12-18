import { describe, expect, it } from "vitest";
import { renderWithUi, screen } from "@/__test__/renderWithUi.js";
import { MotoView } from "./MotoView.js";
import { motoDetailFull } from "@moto125/ui-fixtures/loaders.js";

describe("MotoView", () => {
  it("renders moto title and dock trail", () => {
    const title = motoDetailFull.fullName ?? motoDetailFull.modelName;
    renderWithUi(
      <MotoView
        moto={motoDetailFull}
        breadcrumbs={[
          { label: "Clases de moto", href: "/motos" },
          { label: title },
        ]}
      />,
    );
    expect(screen.getByRole("heading", { level: 1, name: title })).toBeTruthy();
    expect(
      screen.getByRole("heading", { level: 2, name: "Ficha técnica" }),
    ).toBeTruthy();
    expect(document.querySelector("[data-page-chrome]")).toBeTruthy();
    expect(screen.getByRole("navigation", { name: /miga/i })).toBeTruthy();
  });
});
