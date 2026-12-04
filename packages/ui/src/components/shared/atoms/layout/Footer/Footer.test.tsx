import { describe, expect, it } from "vitest";
import { renderWithUi, screen } from "@/__test__/renderWithUi.js";
import { Footer } from "./Footer.js";

describe("Footer", () => {
  it("renders a footer landmark", () => {
    renderWithUi(
      <Footer>
        <span>Chrome</span>
      </Footer>,
    );
    expect(screen.getByRole("contentinfo")).toHaveTextContent("Chrome");
  });
});
