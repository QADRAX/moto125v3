import { describe, expect, it, vi } from "vitest";
import { compareMotos } from "@moto125/ui-fixtures/compareMotos";
import { renderWithUi, screen, userEvent } from "@/__test__/renderWithUi.js";
import { compareTypes } from "@/utils/compare/catalog.js";
import { CompareTypeGroups } from "./CompareTypeGroups.js";

describe("CompareTypeGroups", () => {
  it("groups types and reports the chosen one", async () => {
    const onSelect = vi.fn();
    renderWithUi(
      <CompareTypeGroups
        types={compareTypes(compareMotos)}
        onSelect={onSelect}
      />,
    );
    expect(
      screen.getAllByRole("heading", { level: 3 }).map((h) => h.textContent),
    ).toEqual(["Moto", "Scooter"]);
    await userEvent.click(screen.getByRole("button", { name: "Naked" }));
    expect(onSelect).toHaveBeenCalledWith(compareMotos[1]!.type);
  });
});
