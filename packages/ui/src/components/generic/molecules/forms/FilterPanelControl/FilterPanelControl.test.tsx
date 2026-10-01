"use client";

import { describe, expect, it } from "vitest";
import userEvent from "@testing-library/user-event";
import { renderWithUi, screen } from "@/__test__/renderWithUi.js";
import { FilterPanelControl } from "./FilterPanelControl.js";

describe("FilterPanelControl", () => {
  it("toggles the panel open and closed", async () => {
    const user = userEvent.setup();
    renderWithUi(
      <FilterPanelControl label="Filters" badge={1}>
        <div>Facets</div>
      </FilterPanelControl>,
    );

    const panel = document.querySelector("[data-catalog-browse-filters]");
    expect(panel?.hasAttribute("hidden")).toBe(true);
    await user.click(screen.getByRole("button", { name: /filters/i }));
    expect(panel?.hasAttribute("hidden")).toBe(false);
    expect(screen.getByText("Facets")).toBeTruthy();
  });
});
