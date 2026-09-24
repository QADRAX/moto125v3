import { describe, expect, it } from "vitest";
import { renderWithUi, screen } from "../../../../../test/renderWithUi.js";
import { MediaCard } from "./MediaCard.js";

describe("MediaCard", () => {
  it("renders card title link", () => {
    renderWithUi(
      <MediaCard
        item={{
          href: "/demo",
          title: "Tarjeta demo",
          imageUrl: "https://example.com/x.jpg",
        }}
      />,
    );
    expect(screen.getByRole("link", { name: "Tarjeta demo" })).toBeInTheDocument();
  });
});
