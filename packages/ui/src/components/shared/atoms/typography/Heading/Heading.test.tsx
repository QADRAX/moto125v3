import { describe, expect, it } from "vitest";
import { renderWithUi, screen } from "@/__test__/renderWithUi.js";
import { Heading } from "./Heading.js";

describe("Heading", () => {
  it("renders heading level with correct tag", () => {
    renderWithUi(<Heading level={1}>Main</Heading>);
    expect(
      screen.getByRole("heading", { level: 1, name: "Main" }),
    ).toBeInTheDocument();
  });

  it("applies level typography classes", () => {
    renderWithUi(<Heading level={3}>Section</Heading>);
    expect(screen.getByRole("heading", { level: 3 }).className).toMatch(
      /text-2xl/,
    );
  });

  it("merges sx text transform", () => {
    renderWithUi(
      <Heading level={3} sx={{ textTransform: "uppercase" }}>
        Label
      </Heading>,
    );
    expect(screen.getByRole("heading").className).toContain("uppercase");
  });
});
