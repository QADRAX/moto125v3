import { describe, expect, it } from "vitest";
import { renderWithUi, screen } from "@/__test__/renderWithUi.js";
import { esMessages } from "../../../../../messages/es.js";
import { TaxonomyCard } from "./TaxonomyCard.js";

describe("TaxonomyCard", () => {
  it("renders name and count", () => {
    renderWithUi(
      <TaxonomyCard
        labels={esMessages.motos}
        name="Scooter"
        href="/motos/scooter"
        count={12}
      />,
    );
    expect(screen.getByRole("link", { name: /Scooter/ })).toBeTruthy();
    expect(screen.getByText("12 modelos")).toBeTruthy();
  });
});
