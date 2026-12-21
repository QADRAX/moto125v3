import { expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { SectionIntro } from "./SectionIntro.js";

it("titles the section and says what it holds", () => {
  render(
    <SectionIntro
      kicker="Medido en nuestras pruebas"
      title="Top 5"
      description="Modelos a la venta."
      action={<a href="/comparador">Ir al comparador</a>}
    />,
  );
  expect(screen.getByRole("heading", { level: 2 })).toHaveTextContent("Top 5");
  expect(screen.getByText("Medido en nuestras pruebas")).toBeInTheDocument();
  expect(screen.getByText("Modelos a la venta.")).toBeInTheDocument();
  expect(screen.getByRole("link")).toHaveAttribute("href", "/comparador");
});
