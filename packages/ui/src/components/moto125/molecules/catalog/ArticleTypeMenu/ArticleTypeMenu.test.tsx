"use client";

import { describe, expect, it, vi } from "vitest";
import userEvent from "@testing-library/user-event";
import { renderWithUi, screen } from "@/__test__/renderWithUi.js";
import { ArticleTypeMenu } from "./ArticleTypeMenu.js";

describe("ArticleTypeMenu", () => {
  it("calls onChange when selecting a type", async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    renderWithUi(
      <ArticleTypeMenu
        label="Tipo"
        value="all"
        options={[
          { value: "all", label: "Todos" },
          { value: "pruebas", label: "Pruebas" },
        ]}
        onChange={onChange}
      />,
    );

    await user.click(screen.getByRole("button", { name: /tipo/i }));
    await user.click(screen.getByRole("option", { name: /pruebas/i }));
    expect(onChange).toHaveBeenCalledWith("pruebas");
  });
});
