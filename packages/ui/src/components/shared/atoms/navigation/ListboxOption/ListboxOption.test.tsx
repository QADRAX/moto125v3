import { describe, expect, it } from "vitest";
import { renderWithUi, screen } from "@/__test__/renderWithUi.js";
import { ListboxOption } from "./ListboxOption.js";

describe("ListboxOption", () => {
  it("exposes selection and stays out of the tab order", () => {
    renderWithUi(
      <div role="listbox" aria-label="Demo">
        <ListboxOption href="/a" active>
          A
        </ListboxOption>
      </div>,
    );
    const option = screen.getByRole("option", { name: "A" });
    expect(option).toHaveAttribute("aria-selected", "true");
    expect(option).toHaveAttribute("href", "/a");
    expect(option.tabIndex).toBe(-1);
  });
});
