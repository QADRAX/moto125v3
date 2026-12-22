import { expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { LinkPanel } from "./LinkPanel.js";

it("is one single link with its text, foot and cue", () => {
  render(
    <LinkPanel href="/moto/1" picture="Foto" footer="4190 €" cue="Ver ficha">
      Honda SH 125i
    </LinkPanel>,
  );
  expect(screen.getAllByRole("link")).toHaveLength(1);
  expect(
    screen.getByRole("link", { name: /Honda SH 125i.*4190 €.*Ver ficha/ }),
  ).toHaveAttribute("href", "/moto/1");
  expect(screen.queryByRole("button")).toBeNull();
});
