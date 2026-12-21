import { expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { StampLink } from "./StampLink.js";

it("is a named link to what the seal stands for", () => {
  render(
    <StampLink
      href="/prueba-serac"
      label="Probada"
      detail=" por moto125"
      ariaLabel="Probada por moto125: leer la prueba de Sérac"
    />,
  );
  expect(
    screen.getByRole("link", {
      name: "Probada por moto125: leer la prueba de Sérac",
    }),
  ).toHaveAttribute("href", "/prueba-serac");
});
