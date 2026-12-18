import { describe, expect, it } from "vitest";
import { renderWithUi, screen } from "@/__test__/renderWithUi.js";
import { GroupedList } from "./GroupedList.js";
import { ListItem } from "../../../atoms/layout/ListItem/ListItem.js";

describe("GroupedList", () => {
  it("renders groups with rail labels and list children", () => {
    renderWithUi(
      <GroupedList
        groups={[
          {
            id: "a",
            label: "Scooter",
            count: 2,
            children: (
              <>
                <ListItem>One</ListItem>
                <ListItem>Two</ListItem>
              </>
            ),
          },
        ]}
      />,
    );
    expect(screen.getByText("Scooter")).toBeInTheDocument();
    expect(screen.getByText("One")).toBeInTheDocument();
    expect(screen.getByText("Two")).toBeInTheDocument();
    expect(document.getElementById("a")).toBeTruthy();
  });
});
