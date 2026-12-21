import { expect, it } from "vitest";
import { compareMotos } from "@moto125/ui-fixtures/compareMotos";
import { renderWithUi, screen } from "@/__test__/renderWithUi.js";
import { HomeTypes } from "./HomeTypes.js";

it("says how many models each type has and from what price", () => {
  renderWithUi(
    <HomeTypes
      types={[
        {
          type: compareMotos[0]!.type!,
          href: "/motos/moto/moto-deportiva",
          count: 9,
          minPrice: 3490,
        },
        {
          type: compareMotos[2]!.type!,
          href: "/motos/scooter/scooter-urbano",
          count: 1,
        },
      ]}
    />,
  );
  expect(
    screen.getByRole("link", { name: /Moto deportiva.*9 modelos.*desde 3/ }),
  ).toHaveAttribute("href", "/motos/moto/moto-deportiva");
  expect(
    screen.getByRole("link", { name: /Scooter urbano.*1 modelo$/ }),
  ).toBeInTheDocument();
});
