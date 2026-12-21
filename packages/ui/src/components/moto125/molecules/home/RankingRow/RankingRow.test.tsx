import { expect, it } from "vitest";
import { rankedMotos } from "@moto125/ui-fixtures/rankedMotos";
import { buildMotoRankings } from "@/utils/compare/ranking.js";
import { renderWithUi, screen } from "@/__test__/renderWithUi.js";
import { RankingRow } from "./RankingRow.js";

it("leads to the test and tells how far it is from the first", () => {
  const [leader, second] = buildMotoRankings(rankedMotos)[0]!.entries;
  renderWithUi(
    <RankingRow
      entry={second!}
      metric="speed"
      leader={leader!.value}
      last={leader!.value - 4}
      Link="a"
    />,
  );
  expect(
    screen.getByRole("link", { name: /Marca 4.*104 km\/h.*−1 km\/h/ }),
  ).toHaveAttribute("href", `/${second!.testSlug}`);
});
