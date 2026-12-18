import { describe, expect, it } from "vitest";
import { renderWithUi, screen } from "@/__test__/renderWithUi.js";
import { MotoMediaCard } from "./MotoMediaCard.js";
import { motoDetailFull } from "@moto125/ui-fixtures/loaders.js";

describe("MotoMediaCard", () => {
  it("renders brand+model and year without En tiendas", () => {
    renderWithUi(<MotoMediaCard moto={motoDetailFull} />);
    expect(screen.getByRole("link")).toBeInTheDocument();
    const brand = motoDetailFull.company?.name;
    const title = [brand, motoDetailFull.modelName].filter(Boolean).join(" ");
    expect(screen.getByText(title)).toBeInTheDocument();
    expect(screen.queryByText("En tiendas")).not.toBeInTheDocument();
  });

  it("can leave the brand out of the visible title", () => {
    renderWithUi(<MotoMediaCard moto={motoDetailFull} hideBrand />);
    expect(screen.getByText(motoDetailFull.modelName)).toBeInTheDocument();
    expect(screen.getByRole("link").getAttribute("aria-label")).toContain(
      motoDetailFull.company!.name,
    );
  });

  it("hides price overlay when moto is inactive", () => {
    renderWithUi(
      <MotoMediaCard
        moto={{ ...motoDetailFull, active: false, priece: 3999 }}
      />,
    );
    expect(screen.queryByText(/3\.999/)).not.toBeInTheDocument();
    expect(screen.queryByText("---- €")).not.toBeInTheDocument();
  });

  it("shows price overlay when active moto has no price", () => {
    renderWithUi(
      <MotoMediaCard
        moto={{ ...motoDetailFull, active: true, priece: null }}
      />,
    );
    expect(screen.getByText("---- €")).toBeInTheDocument();
  });

  it("does not render a powertrain icon overlay", () => {
    const { container } = renderWithUi(
      <MotoMediaCard
        moto={{
          ...motoDetailFull,
          engineType: "combustión",
          normativa: "Euro 5",
        }}
      />,
    );
    expect(container.querySelector("svg")).toBeNull();
  });
});
