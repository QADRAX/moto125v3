import { describe, expect, it } from "vitest";
import { renderWithUi, screen } from "../../../../../test/renderWithUi.js";
import { AutoCarousel } from "./AutoCarousel.js";

describe("AutoCarousel", () => {
  it("renders carousel region with slides", () => {
    renderWithUi(
      <AutoCarousel ariaLabel="Demo carousel">
        <div>Slide 1</div>
        <div>Slide 2</div>
      </AutoCarousel>,
    );
    expect(screen.getByLabelText("Demo carousel")).toBeInTheDocument();
    expect(screen.getByText("Slide 1")).toBeInTheDocument();
  });
});
