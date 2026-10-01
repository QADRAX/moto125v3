"use client";

import { describe, expect, it } from "vitest";
import { renderWithUi, screen } from "@/__test__/renderWithUi.js";
import { PaginationDock } from "./PaginationDock.js";

describe("PaginationDock", () => {
  it("renders end sentinel and dock chrome", () => {
    renderWithUi(
      <PaginationDock>
        <nav aria-label="Pages">1 2 3</nav>
      </PaginationDock>,
    );
    expect(
      document.querySelector("[data-catalog-browse-pagination]"),
    ).toBeTruthy();
    expect(
      document.querySelector("[data-catalog-browse-pagination-end]"),
    ).toBeTruthy();
    expect(screen.getByRole("navigation", { name: "Pages" })).toBeTruthy();
  });
});
