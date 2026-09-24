import { describe, expect, it } from "vitest";
import { renderWithUi, screen } from "../../../../../test/renderWithUi.js";
import { MotoMediaCard } from "./MotoMediaCard.js";
import { motoDetailFull } from "../../../../../fixtures/loaders.js";

describe("MotoMediaCard", () => {
  it("renders moto card link", () => {
    renderWithUi(<MotoMediaCard moto={motoDetailFull} />);
    expect(screen.getByRole("link")).toBeInTheDocument();
  });
});
