import { describe, expect, it } from "vitest";
import { renderWithUi, screen } from "@/__test__/renderWithUi.js";
import { GroupedGrid } from "./GroupedGrid.js";
import { Box } from "../../../atoms/layout/Box/Box.js";

describe("GroupedGrid", () => {
  it("renders groups with rail labels and grid children", () => {
    renderWithUi(
      <GroupedGrid
        groups={[
          {
            id: "g1",
            label: "Naked",
            count: 1,
            children: <Box>Card A</Box>,
          },
        ]}
        gridProps={{ min: "md" }}
      />,
    );
    expect(screen.getByText("Naked")).toBeInTheDocument();
    expect(screen.getByText("Card A")).toBeInTheDocument();
    expect(document.getElementById("g1")).toBeTruthy();
  });
});
