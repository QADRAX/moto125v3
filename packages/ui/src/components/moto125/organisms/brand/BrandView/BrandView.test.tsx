import { describe, expect, it } from "vitest";
import { renderWithUi, screen } from "@/__test__/renderWithUi.js";
import { BrandView } from "./BrandView.js";
import {
  brandDetailFull,
  listMotos,
} from "@moto125/ui-fixtures/loaders.js";

describe("BrandView", () => {
  it("renders brand name", () => {
    renderWithUi(
      <BrandView
        company={brandDetailFull}
        motos={listMotos({ companyName: brandDetailFull.name, limit: 6 })}
      />,
    );
    expect(
      screen.getByRole("heading", { level: 1, name: brandDetailFull.name }),
    ).toBeTruthy();
  });
});
