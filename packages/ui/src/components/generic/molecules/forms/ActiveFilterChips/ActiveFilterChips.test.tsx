import { describe, expect, it } from "vitest";
import { renderWithUi, screen } from "@/__test__/renderWithUi.js";
import { ActiveFilterChips } from "./ActiveFilterChips.js";

describe("ActiveFilterChips", () => {
  it("renders chip labels", () => {
    renderWithUi(
      <ActiveFilterChips
        items={[{ key: "a", label: "Marca A", onRemove: () => undefined }]}
      />,
    );
    expect(screen.getByText(/Marca A/)).toBeInTheDocument();
  });
});
