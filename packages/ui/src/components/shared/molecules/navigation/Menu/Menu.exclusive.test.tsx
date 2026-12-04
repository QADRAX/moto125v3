"use client";

import { describe, expect, it } from "vitest";
import userEvent from "@testing-library/user-event";
import { renderWithUi, screen, waitFor } from "@/__test__/renderWithUi.js";
import { ExclusiveOpenProvider } from "../../../../../hooks/useExclusiveOpen.js";
import { Menu } from "../Menu/Menu.js";
import { MENU_MOTION_MS } from "../Menu/Menu.constants.js";
import { MenuOption } from "../../../atoms/navigation/MenuOption/MenuOption.js";

describe("Menu exclusiveId", () => {
  it("opens only one exclusive menu at a time", async () => {
    const user = userEvent.setup();
    renderWithUi(
      <ExclusiveOpenProvider>
        <Menu
          exclusiveId="a"
          aria-label="A"
          triggerLabel="Menu A"
          triggerChildren="A"
        >
          <MenuOption>Alpha</MenuOption>
        </Menu>
        <Menu
          exclusiveId="b"
          aria-label="B"
          triggerLabel="Menu B"
          triggerChildren="B"
        >
          <MenuOption>Beta</MenuOption>
        </Menu>
      </ExclusiveOpenProvider>,
    );

    await user.click(screen.getByRole("button", { name: /menu a/i }));
    expect(screen.getByRole("option", { name: /alpha/i })).toBeTruthy();
    await user.click(screen.getByRole("button", { name: /menu b/i }));
    await waitFor(
      () => {
        expect(screen.queryByRole("option", { name: /alpha/i })).toBeNull();
        expect(screen.getByRole("option", { name: /beta/i })).toBeTruthy();
      },
      { timeout: MENU_MOTION_MS * 2 + 100 },
    );
  });
});
