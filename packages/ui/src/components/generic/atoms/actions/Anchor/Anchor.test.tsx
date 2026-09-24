import { describe, expect, it } from "vitest";
import { renderWithUi, screen } from "../../../../../test/renderWithUi.js";
import { Anchor } from "./Anchor.js";

describe("Anchor", () => {
  it("renders a link with href", () => {
    renderWithUi(<Anchor href="/test">Link</Anchor>);
    expect(screen.getByRole("link", { name: "Link" })).toHaveAttribute("href", "/test");
  });

  it("applies underline hover variant", () => {
    renderWithUi(
      <Anchor href="/test" underline="hover">
        Link
      </Anchor>,
    );
    expect(screen.getByRole("link").className).toContain("hover:underline");
  });

  it("applies inherit variant", () => {
    renderWithUi(
      <Anchor href="/test" variant="inherit">
        Link
      </Anchor>,
    );
    expect(screen.getByRole("link").className).toContain("text-inherit");
  });
});
