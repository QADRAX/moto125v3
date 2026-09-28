import { describe, expect, it } from "vitest";
import { renderWithUi, screen } from "@/__test__/renderWithUi.js";
import { MediaCard } from "./MediaCard.js";

const item = {
  href: "/demo",
  title: "Tarjeta demo",
  imageUrl: "https://example.com/x.jpg",
  meta: "21 sept 2026",
  badgeLabel: "PRUEBAS",
};

describe("MediaCard", () => {
  it("renders editorial title link", () => {
    renderWithUi(<MediaCard item={item} appearance="editorial" />);
    expect(
      screen.getByRole("link", { name: /Tarjeta demo/ }),
    ).toBeInTheDocument();
  });

  it("editorial shows title before meta and includes article type", () => {
    const { container } = renderWithUi(
      <MediaCard item={item} appearance="editorial" />,
    );
    expect(screen.getByText("PRUEBAS")).toBeInTheDocument();
    const text = container.textContent ?? "";
    expect(text.indexOf("Tarjeta demo")).toBeLessThan(
      text.indexOf("21 sept 2026"),
    );
  });

  it("featured shares title → meta + type order", () => {
    const { container } = renderWithUi(
      <MediaCard item={item} appearance="featured" size="hero" />,
    );
    expect(screen.getByText("PRUEBAS")).toBeInTheDocument();
    const text = container.textContent ?? "";
    expect(text.indexOf("Tarjeta demo")).toBeLessThan(
      text.indexOf("21 sept 2026"),
    );
  });
});
