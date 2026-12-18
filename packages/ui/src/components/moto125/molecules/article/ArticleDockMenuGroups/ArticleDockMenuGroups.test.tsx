import { describe, expect, it } from "vitest";
import { renderWithUi, screen } from "@/__test__/renderWithUi.js";
import { ArticleDockMenuGroups } from "./ArticleDockMenuGroups.js";

const group = (key: string, label: string) => ({
  key,
  label,
  items: [{ key: `${key}-1`, href: `/${key}`, label: `Ir a ${label}` }],
});

describe("ArticleDockMenuGroups", () => {
  it("renders items without group label for a single group", () => {
    renderWithUi(<ArticleDockMenuGroups groups={[group("honda", "Honda")]} />);
    expect(screen.getByText("Ir a Honda")).toBeTruthy();
    expect(screen.queryByText("Honda")).toBeNull();
  });

  it("labels each group when there are several", () => {
    renderWithUi(
      <ArticleDockMenuGroups
        groups={[group("honda", "Honda"), group("yamaha", "Yamaha")]}
      />,
    );
    expect(screen.getByText("Honda")).toBeTruthy();
    expect(screen.getByText("Yamaha")).toBeTruthy();
    expect(screen.getByText("Ir a Yamaha")).toBeTruthy();
  });
});
