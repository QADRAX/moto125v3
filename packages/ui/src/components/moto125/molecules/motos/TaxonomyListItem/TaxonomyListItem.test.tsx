import { describe, expect, it } from "vitest";
import { renderWithUi, screen } from "@/__test__/renderWithUi.js";
import { esMessages } from "../../../../../messages/es.js";
import { TaxonomyListItem } from "./TaxonomyListItem.js";

describe("TaxonomyListItem", () => {
  it("renders a listitem link for a class", () => {
    renderWithUi(
      <TaxonomyListItem
        labels={esMessages.motos}
        variant="class"
        name="Scooter"
        href="/motos/scooter"
        count={12}
      />,
    );

    expect(screen.getByRole("listitem")).toBeTruthy();
    const link = screen.getByRole("link");
    expect(link.getAttribute("href")).toBe("/motos/scooter");
    expect(link.textContent).toMatch(/Scooter/i);
  });
});
