import { describe, expect, it, vi } from "vitest";
import userEvent from "@testing-library/user-event";
import { renderWithUi, screen } from "@/__test__/renderWithUi.js";
import { Select } from "./Select.js";

const brands = [
  { value: "yamaha", label: "Yamaha" },
  { value: "honda", label: "Honda" },
  { value: "sym", label: "SYM" },
  { value: "zontes", label: "Zontes" },
];

describe("Select", () => {
  it("filters options by search text when searchable", async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    renderWithUi(
      <Select
        label="Marca"
        options={brands}
        searchable
        multiple
        triggerLayout="full"
        fullWidth
        onChange={onChange}
      />,
    );

    await user.click(screen.getByRole("button", { name: /open marca/i }));
    expect(screen.getByRole("option", { name: /yamaha/i })).toBeTruthy();
    await user.type(screen.getByRole("searchbox"), "sym");
    expect(screen.getByRole("option", { name: /sym/i })).toBeTruthy();
    expect(screen.queryByRole("option", { name: /yamaha/i })).toBeNull();
  });

  it("clears search on Escape before closing", async () => {
    const user = userEvent.setup();
    renderWithUi(
      <Select
        label="Marca"
        options={brands}
        searchable
        multiple
        triggerLayout="full"
        fullWidth
        onChange={() => undefined}
      />,
    );

    await user.click(screen.getByRole("button", { name: /open marca/i }));
    const input = screen.getByRole("searchbox");
    await user.type(input, "zon");
    await user.keyboard("{Escape}");
    expect(input).toHaveValue("");
    expect(screen.getByRole("button", { name: /open marca/i })).toHaveAttribute(
      "aria-expanded",
      "true",
    );
  });
});
