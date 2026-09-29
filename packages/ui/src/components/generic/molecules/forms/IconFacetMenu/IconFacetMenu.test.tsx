import { describe, expect, it, vi } from "vitest";
import userEvent from "@testing-library/user-event";
import { renderWithUi, screen } from "@/__test__/renderWithUi.js";
import { IconFacetMenu } from "./IconFacetMenu.js";
import type { FacetOption } from "../../../../../utils/catalog/types.js";

const brands: FacetOption[] = [
  { value: "yamaha", label: "Yamaha", count: 12 },
  { value: "honda", label: "Honda", count: 8 },
  { value: "sym", label: "SYM", count: 5 },
  { value: "zontes", label: "Zontes", count: 3 },
];

describe("IconFacetMenu", () => {
  it("filters options by search text when searchable", async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    renderWithUi(
      <IconFacetMenu
        label="Marca"
        options={brands}
        searchable
        onChange={onChange}
      />,
    );

    await user.click(screen.getByRole("button", { name: /abrir marca/i }));
    expect(screen.getByRole("option", { name: /yamaha/i })).toBeTruthy();
    expect(screen.getByRole("option", { name: /honda/i })).toBeTruthy();

    await user.type(screen.getByRole("searchbox"), "sym");
    expect(screen.getByRole("option", { name: /sym/i })).toBeTruthy();
    expect(screen.queryByRole("option", { name: /yamaha/i })).toBeNull();
    expect(screen.queryByRole("option", { name: /honda/i })).toBeNull();
  });

  it("clears search on Escape before closing", async () => {
    const user = userEvent.setup();
    renderWithUi(
      <IconFacetMenu
        label="Marca"
        options={brands}
        searchable
        onChange={() => undefined}
      />,
    );

    await user.click(screen.getByRole("button", { name: /abrir marca/i }));
    const input = screen.getByRole("searchbox");
    await user.type(input, "zon");
    expect(screen.getByRole("option", { name: /zontes/i })).toBeTruthy();
    expect(screen.queryByRole("option", { name: /yamaha/i })).toBeNull();

    await user.keyboard("{Escape}");
    expect(input).toHaveValue("");
    expect(screen.getByRole("option", { name: /yamaha/i })).toBeTruthy();
    expect(screen.getByRole("button", { name: /abrir marca/i })).toHaveAttribute(
      "aria-expanded",
      "true",
    );
  });
});
