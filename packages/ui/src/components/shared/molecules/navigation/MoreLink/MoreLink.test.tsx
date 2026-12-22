import { expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { MoreLink } from "./MoreLink.js";

it("links to the whole list", () => {
  render(<MoreLink href="/articulos" label="Ver más" />);
  expect(screen.getByRole("link", { name: "Ver más" })).toHaveAttribute(
    "href",
    "/articulos",
  );
});
