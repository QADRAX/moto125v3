import { expect, it } from "vitest";
import { renderWithUi, screen } from "@/__test__/renderWithUi.js";
import { HomeBrands } from "./HomeBrands.js";

it("leads to each brand, also without logo, with its count of models", () => {
  renderWithUi(
    <HomeBrands brands={[{ brand: "Sérac", slug: "serac", count: 4 }]} />,
  );
  const tile = screen.getByRole("link", { name: /Sérac/ });
  expect(tile).toHaveAttribute("href", "/marcas/serac");
  expect(tile).toHaveTextContent("4 modelos");
});
