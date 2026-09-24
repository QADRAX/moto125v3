import { describe, expect, it } from "vitest";
import { renderWithUi, screen } from '@/__test__/renderWithUi.js';
import { FeaturedMediaCard } from "./FeaturedMediaCard.js";

describe("FeaturedMediaCard", () => {
  it("renders featured item title", () => {
    renderWithUi(
      <FeaturedMediaCard
        item={{
          href: "/articulos/demo",
          title: "Destacado",
          imageUrl: "https://example.com/h.jpg",
        }}
      />,
    );
    expect(screen.getByText("Destacado")).toBeInTheDocument();
  });
});
