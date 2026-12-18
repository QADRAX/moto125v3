"use client";

import { describe, expect, it } from "vitest";
import userEvent from "@testing-library/user-event";
import { renderWithUi, screen } from "@/__test__/renderWithUi.js";
import { FilterMenu } from "./FilterMenu.js";

describe("FilterMenu", () => {
  it("opens a menu with facet children and shows badge", async () => {
    const user = userEvent.setup();
    renderWithUi(
      <FilterMenu label="Filters" badge={2} exclusiveId={null}>
        <div>Facets</div>
      </FilterMenu>,
    );

    expect(screen.getByTestId("catalog-filters-badge").textContent).toBe("2");
    await user.click(screen.getByRole("button", { name: /filters/i }));
    expect(screen.getByRole("menu")).toBeTruthy();
    expect(screen.getByText("Facets")).toBeTruthy();
  });
});
