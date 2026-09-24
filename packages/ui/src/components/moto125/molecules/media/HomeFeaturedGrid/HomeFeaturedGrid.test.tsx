import { describe, expect, it } from "vitest";
import { renderWithUi, screen } from "../../../../../test/renderWithUi.js";
import { HomeFeaturedGrid } from "./HomeFeaturedGrid.js";

const item = {
  href: "/articulos/a",
  title: "Hero",
  imageUrl: "https://example.com/a.jpg",
};

describe("HomeFeaturedGrid", () => {
  it("renders hero and grid items", () => {
    renderWithUi(
      <HomeFeaturedGrid
        hero={item}
        items={[{ ...item, title: "Secundaria", href: "/articulos/b" }]}
      />,
    );
    expect(screen.getByText("Hero")).toBeInTheDocument();
    expect(screen.getByText("Secundaria")).toBeInTheDocument();
  });
});
