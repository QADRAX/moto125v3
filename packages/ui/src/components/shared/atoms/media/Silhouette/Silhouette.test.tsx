import { describe, expect, it } from "vitest";
import { renderWithUi, screen } from "@/__test__/renderWithUi.js";
import { Silhouette } from "./Silhouette.js";

const base = {
  src: "/type.png",
  crop: [10, 20, 300, 200] as const,
  sourceSize: [512, 400] as const,
};

describe("Silhouette", () => {
  it("crops and names the drawing", () => {
    renderWithUi(<Silhouette {...base} label="Naked" />);
    const svg = screen.getByRole("img", { name: "Naked" });
    expect(svg).toHaveAttribute("viewBox", "10 20 300 200");
    expect(svg.querySelector("image")).toHaveAttribute("width", "512");
    expect(svg.querySelector("filter")).toBeNull();
  });

  it("shows the whole image without a crop", () => {
    renderWithUi(<Silhouette src="/type.png" label="Naked" />);
    expect(screen.getByRole("img")).toHaveAttribute("viewBox", "0 0 100 100");
  });

  it("is decorative without label and fills with the tint", () => {
    const { container } = renderWithUi(<Silhouette {...base} tint="primary" />);
    const svg = container.querySelector("svg")!;
    expect(svg).toHaveAttribute("aria-hidden", "true");
    const id = svg.querySelector("filter")!.id;
    expect(svg.querySelector("image")).toHaveAttribute("filter", `url(#${id})`);
  });
});
