import { describe, expect, it } from "vitest";
import { renderWithUi, screen } from "@/__test__/renderWithUi.js";
import { BrandMotoSections } from "./BrandMotoSections.js";
import {
  brandDetailFull,
  listMotos,
} from "@moto125/ui-fixtures/loaders.js";

describe("BrandMotoSections", () => {
  const motos = listMotos({ companyName: brandDetailFull.name, limit: 6 });

  it("renders model sections when motos exist", () => {
    renderWithUi(<BrandMotoSections motos={motos} />);
    expect(screen.getByRole("heading", { name: "Modelos" })).toBeTruthy();
  });

  it("merges slotProps on root", () => {
    renderWithUi(
      <BrandMotoSections
        motos={motos}
        slotProps={{ root: { "data-testid": "brand-moto-sections" } }}
      />,
    );
    expect(screen.getByTestId("brand-moto-sections")).toBeTruthy();
  });
});
