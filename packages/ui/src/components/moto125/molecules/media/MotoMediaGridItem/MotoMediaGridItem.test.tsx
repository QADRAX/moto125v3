import { describe, expect, it } from "vitest";
import { renderWithUi, screen } from "@/__test__/renderWithUi.js";
import { motoDetailFull } from "@moto125/ui-fixtures/loaders.js";
import { MotoMediaGridItem } from "./MotoMediaGridItem.js";

describe("MotoMediaGridItem", () => {
  it("renders moto media card link", () => {
    renderWithUi(<MotoMediaGridItem moto={motoDetailFull} />);
    expect(screen.getByRole("link")).toBeInTheDocument();
  });
});
