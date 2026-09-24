import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { List } from "./List.js";
import { ListItem } from "../ListItem/ListItem.js";

describe("List", () => {
  it("renders list items", () => {
    render(
      <List>
        <ListItem>One</ListItem>
        <ListItem>Two</ListItem>
      </List>,
    );
    expect(screen.getByRole("list")).toBeTruthy();
    expect(screen.getByText("One")).toBeTruthy();
  });
});
