import { describe, expect, it } from "vitest";
import { renderWithUi, screen, userEvent } from '@/__test__/renderWithUi.js';
import { MotoMediaCard } from "./MotoMediaCard.js";
import { motoDetailFull } from '@moto125/ui-fixtures/loaders.js';

describe("MotoMediaCard", () => {
  it("renders brand+model and year without En tiendas", () => {
    renderWithUi(<MotoMediaCard moto={motoDetailFull} />);
    expect(screen.getByRole("link")).toBeInTheDocument();
    const brand = motoDetailFull.company?.name;
    const title = [brand, motoDetailFull.modelName].filter(Boolean).join(" ");
    expect(screen.getByText(title)).toBeInTheDocument();
    expect(screen.queryByText("En tiendas")).not.toBeInTheDocument();
  });

  it("hides price overlay when moto is inactive", () => {
    renderWithUi(
      <MotoMediaCard moto={{ ...motoDetailFull, active: false, priece: 3999 }} />,
    );
    expect(screen.queryByText(/3\.999/)).not.toBeInTheDocument();
    expect(screen.queryByText("---- €")).not.toBeInTheDocument();
  });

  it("shows placeholder when active moto has no price", () => {
    renderWithUi(
      <MotoMediaCard moto={{ ...motoDetailFull, active: true, priece: null }} />,
    );
    expect(screen.getByText("---- €")).toBeInTheDocument();
  });

  it("shows two-line powertrain tooltip on icon hover", async () => {
    const user = userEvent.setup();
    const { container } = renderWithUi(
      <MotoMediaCard
        moto={{
          ...motoDetailFull,
          engineType: "combustión",
          normativa: "Euro 5",
          fichaTecnica: {
            combustionEngine: {
              engineDisplacement: 125,
              horsePower: 15,
            },
          },
        }}
      />,
    );
    const icon = container.querySelector("svg");
    expect(icon).toBeTruthy();
    await user.hover(icon!);
    expect(screen.getByRole("tooltip").textContent).toBe(
      "Combustión · Euro 5\n125 cc · 15 CV",
    );
  });
});
