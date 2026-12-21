import { expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { LinkTile } from "./LinkTile.js";

it("is one link with its picture and text", () => {
  render(
    <LinkTile href="/motos/naked" picture="Dibujo">
      Naked
    </LinkTile>,
  );
  expect(screen.getByRole("link", { name: /Dibujo.*Naked/ })).toHaveAttribute(
    "href",
    "/motos/naked",
  );
});
