import { describe, expect, it } from "vitest";
import { renderWithUi, screen } from "@/__test__/renderWithUi.js";
import { Aside } from "./Aside.js";

describe("Aside", () => {
  it("renders complementary content", () => {
    renderWithUi(
      <Aside aria-label="Sidebar">
        <span>Panel</span>
      </Aside>,
    );
    expect(screen.getByLabelText("Sidebar")).toHaveTextContent("Panel");
  });
});
