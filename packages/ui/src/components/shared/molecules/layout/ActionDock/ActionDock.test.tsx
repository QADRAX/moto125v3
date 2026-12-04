"use client";

import { describe, expect, it } from "vitest";
import { renderWithUi, screen } from "@/__test__/renderWithUi.js";
import { ActionDock } from "./ActionDock.js";

describe("ActionDock", () => {
  it("renders sticky dock chrome with leading and trailing", () => {
    renderWithUi(
      <ActionDock leading={<span>Lead</span>} trailing={<span>Trail</span>} />,
    );
    expect(document.querySelector("[data-action-dock]")).toBeTruthy();
    expect(
      document.querySelector("[data-action-dock-leading]")?.textContent,
    ).toBe("Lead");
    expect(
      document.querySelector("[data-action-dock-trailing]")?.textContent,
    ).toBe("Trail");
  });

  it("hides presence when visible is false", () => {
    renderWithUi(
      <ActionDock visible={false} leading={<span>Lead</span>} />,
    );
    const root = document.querySelector("[data-action-dock]");
    expect(root?.getAttribute("data-action-dock-visible")).toBe("false");
    expect(root?.getAttribute("aria-hidden")).toBe("true");
  });

  it("renders nothing when disabled", () => {
    renderWithUi(
      <ActionDock enabled={false} leading={<span>Lead</span>} />,
    );
    expect(document.querySelector("[data-action-dock]")).toBeNull();
  });

  it("renders optional center children", () => {
    renderWithUi(
      <ActionDock leading={<span>L</span>}>
        <span>Center</span>
      </ActionDock>,
    );
    expect(screen.getByText("Center")).toBeInTheDocument();
    expect(document.querySelector("[data-action-dock-center]")).toBeTruthy();
  });
});
