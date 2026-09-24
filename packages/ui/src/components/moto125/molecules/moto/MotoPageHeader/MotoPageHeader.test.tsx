import { describe, expect, it } from "vitest";
import { renderWithUi, screen } from "@/__test__/renderWithUi.js";
import { MotoPageHeader } from "./MotoPageHeader.js";
import { motoDetailFull } from "@moto125/ui-fixtures/loaders.js";

describe("MotoPageHeader", () => {
  it("renders moto title", () => {
    const title = motoDetailFull.fullName ?? motoDetailFull.modelName;
    renderWithUi(<MotoPageHeader moto={motoDetailFull} />);
    expect(screen.getByRole("heading", { level: 1, name: title })).toBeTruthy();
  });
});
