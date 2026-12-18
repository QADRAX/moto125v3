import { describe, expect, it, vi } from "vitest";
import { renderWithUi, screen, userEvent } from "@/__test__/renderWithUi.js";
import { HeaderSearch } from "./HeaderSearch.js";

const labels = { open: "Buscar" };

describe("HeaderSearch", () => {
  it("opens the search dialog", async () => {
    const onOpen = vi.fn();
    renderWithUi(<HeaderSearch labels={labels} open={false} onOpen={onOpen} />);
    const button = screen.getByRole("button", { name: "Buscar" });
    expect(button).toHaveAttribute("aria-haspopup", "dialog");
    await userEvent.click(button);
    expect(onOpen).toHaveBeenCalledOnce();
  });
});
