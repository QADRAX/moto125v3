import { describe, expect, it, vi } from "vitest";
import { renderWithUi, screen } from "@/__test__/renderWithUi.js";
import { PaginationPageSize } from "./PaginationPageSize.js";

describe("PaginationPageSize", () => {
  it("renders dock-meta text trigger without bordered chrome", () => {
    renderWithUi(
      <PaginationPageSize
        value={12}
        onChange={() => undefined}
        labels={{ pageSize: "Por página", pageSizeValue: "{size} por página" }}
      />,
    );
    const trigger = screen.getByRole("button", { name: /12 por página/i });
    expect(trigger).toBeTruthy();
    // Facet Select chrome uses a visible border token; text trigger only has border-0 reset.
    expect(trigger.className).not.toMatch(/border-\[var\(--color-border\)\]/);
    expect(trigger.className).not.toMatch(/bg-\[var\(--color-surface\)\]/);
  });

  it("calls onChange when an option is picked", async () => {
    const onChange = vi.fn();
    renderWithUi(
      <PaginationPageSize
        value={12}
        onChange={onChange}
        labels={{ pageSizeValue: "{size} por página" }}
      />,
    );
    screen.getByRole("button", { name: /12 por página/i }).click();
    const option = await screen.findByRole("option", {
      name: /24 por página/i,
    });
    option.click();
    expect(onChange).toHaveBeenCalledWith(24);
  });
});
