import { describe, expect, it } from "vitest";
import { renderWithUi, screen } from "@/__test__/renderWithUi.js";
import { TaxonomyCard } from "./TaxonomyCard.js";

describe("TaxonomyCard", () => {
  it("renders name and count", () => {
    renderWithUi(
      <TaxonomyCard name="Scooter" href="/motos/scooter" count={12} />,
    );
    expect(screen.getByRole("link", { name: /Scooter/ })).toBeTruthy();
    expect(screen.getByText("12 modelos")).toBeTruthy();
  });
});
