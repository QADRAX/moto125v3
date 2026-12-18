import { describe, expect, it } from "vitest";
import { renderWithUi, screen } from "@/__test__/renderWithUi.js";
import { EditorialMediaCard } from "./EditorialMediaCard.js";

const item = {
  href: "/articulos/demo",
  title: "Prueba demo",
  imageUrl: "https://example.com/x.jpg",
};

describe("EditorialMediaCard", () => {
  it("links the card and lazy-loads the image by default", () => {
    renderWithUi(<EditorialMediaCard item={item} />);
    expect(screen.getByRole("link", { name: "Prueba demo" })).toBeTruthy();
    expect(screen.getByAltText("Prueba demo").getAttribute("loading")).toBe(
      "lazy",
    );
  });

  it("eager-loads the image when large", () => {
    renderWithUi(<EditorialMediaCard item={item} size="large" />);
    expect(screen.getByAltText("Prueba demo").getAttribute("loading")).toBe(
      "eager",
    );
  });
});
