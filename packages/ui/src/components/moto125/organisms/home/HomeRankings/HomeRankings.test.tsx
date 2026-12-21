import { expect, it } from "vitest";
import { compareMotos } from "@moto125/ui-fixtures/compareMotos";
import { rankedMotos } from "@moto125/ui-fixtures/rankedMotos";
import { buildMotoRankings } from "@/utils/compare/ranking.js";
import { renderWithUi, screen, userEvent } from "@/__test__/renderWithUi.js";
import { HomeRankings } from "./HomeRankings.js";

const rankings = buildMotoRankings([
  ...rankedMotos,
  ...rankedMotos.map((moto) => ({
    ...moto,
    id: `s${moto.id}`,
    type: compareMotos[3]!.type,
    test: { ...moto.test!, weight: undefined },
  })),
]);
const title = () => screen.getByRole("heading", { level: 2 }).textContent;

it("changes the ranking with the class and the figure", async () => {
  renderWithUi(<HomeRankings rankings={rankings} />);
  // Every moto measured, up to ten.
  expect(title()).toBe("Top 6 motos más rápidas");
  await userEvent.click(screen.getByRole("button", { name: "Peso" }));
  expect(title()).toBe("Top 6 motos más ligeras");
  expect(screen.getByText("130")).toHaveTextContent("130 kg");
  expect(
    screen.getByRole("link", { name: /Marca 1.*131 kg.*\+1 kg/ }),
  ).toBeVisible();
  // No scooter has been weighed: back to the first figure.
  await userEvent.click(screen.getByRole("radio", { name: "Scooters" }));
  expect(title()).toBe("Top 6 scooters más rápidos");
  expect(screen.queryByRole("button", { name: "Peso" })).toBeNull();
});

it("leads to the test of each place, and to the comparator", () => {
  renderWithUi(<HomeRankings rankings={rankings} />);
  expect(
    screen.getByRole("link", { name: /Marca 4.*104 km\/h/ }),
  ).toHaveAttribute("href", "/prueba-n4");
  expect(
    screen.getByRole("link", { name: "Ir al comparador" }),
  ).toHaveAttribute("href", "/comparador");
  expect(screen.queryByRole("link", { name: /Comparar/ })).toBeNull();
});
