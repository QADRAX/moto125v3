import { describe, expect, it } from "vitest";
import { renderWithUi, screen } from "@/__test__/renderWithUi.js";
import { ProsConsHeading } from "./ProsConsHeading.js";

describe("ProsConsHeading", () => {
  it("renders a pro heading with a decorative check", () => {
    renderWithUi(<ProsConsHeading kind="pro" label="Fortalezas" />);
    expect(screen.getByText("Fortalezas")).toBeInTheDocument();
    expect(screen.getByText("✓").closest("[aria-hidden]")).not.toBeNull();
  });

  it("renders a con heading with a cross", () => {
    renderWithUi(<ProsConsHeading kind="con" label="Debilidades" />);
    expect(screen.getByText("✕")).toBeInTheDocument();
  });
});
