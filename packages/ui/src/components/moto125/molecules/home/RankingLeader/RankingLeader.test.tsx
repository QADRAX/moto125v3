import { expect, it } from "vitest";
import { rankedMotos } from "@moto125/ui-fixtures/rankedMotos";
import { buildMotoRankings } from "@/utils/compare/ranking.js";
import { renderWithUi, screen } from "@/__test__/renderWithUi.js";
import { RankingLeader } from "./RankingLeader.js";

it("shows the figure and is one link to its test", () => {
  renderWithUi(
    <RankingLeader
      entry={buildMotoRankings(rankedMotos)[0]!.entries[0]!}
      metric="speed"
      readTest="Leer la prueba"
      Link="a"
    />,
  );
  expect(screen.getByText("105")).toHaveTextContent("105 km/h");
  expect(
    screen.getAllByRole("link").map((link) => link.getAttribute("href")),
  ).toEqual(["/prueba-n5"]);
});
