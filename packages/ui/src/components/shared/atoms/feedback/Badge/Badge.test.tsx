import { describe, expect, it } from "vitest";
import { renderWithUi, screen } from "@/__test__/renderWithUi.js";
import { Badge } from "./Badge.js";

describe("Badge", () => {
  it("shows badge text", () => {
    renderWithUi(<Badge>New</Badge>);
    expect(screen.getByText("New")).toBeInTheDocument();
  });

  it("applies filled primary styles", () => {
    renderWithUi(<Badge variant="filled">Tag</Badge>);
    expect(screen.getByText("Tag").className).toContain("var(--color-primary)");
    expect(screen.getByText("Tag").className).toContain("text-white");
  });

  it("applies outlined variant with border", () => {
    renderWithUi(<Badge variant="outlined">Euro 5</Badge>);
    const el = screen.getByText("Euro 5");
    expect(el.className).toContain("border");
    expect(el.className).toContain("var(--color-primary)");
  });

  it("applies success color", () => {
    renderWithUi(
      <Badge variant="filled" color="success">
        OK
      </Badge>,
    );
    expect(screen.getByText("OK").className).toContain("var(--color-success)");
  });

  it("applies danger color", () => {
    renderWithUi(
      <Badge variant="filled" color="danger">
        Alert
      </Badge>,
    );
    expect(screen.getByText("Alert").className).toContain(
      "var(--color-danger)",
    );
  });
});
