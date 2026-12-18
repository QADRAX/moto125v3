import { describe, expect, it } from "vitest";
import { renderWithUi, screen } from "@/__test__/renderWithUi.js";
import { Main } from "./Main.js";

describe("Main", () => {
  it("renders a main landmark", () => {
    renderWithUi(
      <Main>
        <span>Content</span>
      </Main>,
    );
    expect(screen.getByRole("main")).toHaveTextContent("Content");
  });
});
