import { describe, expect, it } from "vitest";
import { renderWithUi, screen } from "@/__test__/renderWithUi.js";
import { motoDetailFull } from "@moto125/ui-fixtures/loaders.js";
import { MotoHero } from "./MotoHero.js";

const title = motoDetailFull.fullName ?? motoDetailFull.modelName;

describe("MotoHero", () => {
  it("shows name, price and availability together", () => {
    renderWithUi(
      <MotoHero
        moto={{
          ...motoDetailFull,
          active: true,
          priece: 2999,
          normativa: "Euro 5plus",
          year: 2025,
        }}
      />,
    );
    expect(
      screen.getByRole("heading", { level: 1, name: title }),
    ).toBeInTheDocument();
    expect(screen.getByText(/2\.?999\s*€/)).toBeInTheDocument();
    expect(screen.getByText("En tiendas · Euro 5+ · 2025")).toBeInTheDocument();
  });

  it("links to the comparator only when the moto can be compared", () => {
    const { rerender } = renderWithUi(<MotoHero moto={motoDetailFull} />);
    expect(screen.queryByRole("link", { name: "Comparar" })).toBeNull();
    rerender(<MotoHero moto={motoDetailFull} compareHref="/comparador/77" />);
    expect(screen.getByRole("link", { name: "Comparar" })).toHaveAttribute(
      "href",
      "/comparador/77",
    );
  });

  it("says when an on-sale price is unknown, also when the API sends 0", () => {
    renderWithUi(
      <MotoHero moto={{ ...motoDetailFull, active: true, priece: 0 }} />,
    );
    expect(screen.getByText("Precio no disponible")).toBeInTheDocument();
  });

  it("hides the price of a discontinued moto and links generations", () => {
    renderWithUi(
      <MotoHero
        moto={{ ...motoDetailFull, active: false, priece: 2999, year: 2020 }}
        generations={[
          {
            ...motoDetailFull,
            documentId: "next",
            moto125Id: "77",
            year: 2025,
            normativa: "Euro 5plus",
          },
        ]}
      />,
    );
    expect(screen.getByText(/^Descatalogada/)).toBeInTheDocument();
    expect(screen.queryByText(/€|Precio/)).toBeNull();
    expect(
      screen.getByRole("link", { name: "2025 · Euro 5+" }),
    ).toHaveAttribute("href", "/moto/77");
  });
});
