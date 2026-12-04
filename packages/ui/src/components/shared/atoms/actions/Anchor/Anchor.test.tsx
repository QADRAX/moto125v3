import { describe, expect, it } from "vitest";
import { renderWithUi, screen } from "@/__test__/renderWithUi.js";
import { Anchor } from "./Anchor.js";

describe("Anchor", () => {
  it("renders a link with href", () => {
    renderWithUi(<Anchor href="/test">Link</Anchor>);
    expect(screen.getByRole("link", { name: "Link" })).toHaveAttribute(
      "href",
      "/test",
    );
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

  it("applies typography and tone presets", () => {
    renderWithUi(
      <Anchor href="/test" typography="label" tone="primary">
        More
      </Anchor>,
    );
    const cls = screen.getByRole("link").className;
    expect(cls).toContain("uppercase");
    expect(cls).toContain("font-heading");
  });
});
