"use client";

import { describe, expect, it, vi } from "vitest";
import userEvent from "@testing-library/user-event";
import { renderWithUi, screen, waitFor } from "@/__test__/renderWithUi.js";
import { Menu } from "../Menu/Menu.js";
import { MenuSubmenu } from "./MenuSubmenu.js";

describe("MenuSubmenu", () => {
  it("opens searchable options and toggles multi select without closing root", async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    renderWithUi(
      <Menu aria-label="Filters" triggerLabel="Filters" closeOnSelect={false}>
        <MenuSubmenu
          label="Brand"
          searchable
          multiple
          options={[
            { value: "a", label: "Aprilia" },
            { value: "h", label: "Honda" },
          ]}
          value={[]}
          onChange={onChange}
        />
      </Menu>,
    );

    await user.click(screen.getByRole("button", { name: /filters/i }));
    await user.click(screen.getByRole("menuitem", { name: /brand/i }));
    await waitFor(() => {
      expect(screen.getByRole("option", { name: /honda/i })).toBeTruthy();
    });
    await user.click(screen.getByRole("option", { name: /honda/i }));
    expect(onChange).toHaveBeenCalledWith(["h"]);
    expect(screen.getByRole("option", { name: /honda/i })).toBeTruthy();
    expect(screen.getByRole("menu", { name: /filters/i })).toBeTruthy();
  });

  it("portals drill-in cover into the parent sheet on narrow viewports", async () => {
    Object.defineProperty(document.documentElement, "clientWidth", {
      configurable: true,
      value: 390,
    });
    Object.defineProperty(document.documentElement, "clientHeight", {
      configurable: true,
      value: 800,
    });
    const user = userEvent.setup();
    renderWithUi(
      <Menu aria-label="Filters" triggerLabel="Filters" closeOnSelect={false}>
        <MenuSubmenu
          label="Brand"
          options={[{ value: "h", label: "Honda" }]}
          value={[]}
          onChange={() => {}}
        />
      </Menu>,
    );

    await user.click(screen.getByRole("button", { name: /filters/i }));
    const parent = screen.getByRole("menu", { name: /filters/i });
    expect(parent.getAttribute("data-menu-layout")).toBe("sheet");
    await user.click(screen.getByRole("menuitem", { name: /brand/i }));
    const drill = await waitFor(() => {
      const el = document.querySelector("[data-menu-drill]");
      expect(el).toBeTruthy();
      return el as HTMLElement;
    });
    expect(parent.contains(drill)).toBe(true);
    expect(screen.getByRole("option", { name: /honda/i })).toBeTruthy();
  });

  it("portals cascade flyout outside the parent menu surface", async () => {
    Object.defineProperty(document.documentElement, "clientWidth", {
      configurable: true,
      value: 1024,
    });
    Object.defineProperty(document.documentElement, "clientHeight", {
      configurable: true,
      value: 800,
    });
    const user = userEvent.setup();
    renderWithUi(
      <Menu aria-label="Filters" triggerLabel="Filters" closeOnSelect={false}>
        <MenuSubmenu
          label="Brand"
          options={[{ value: "h", label: "Honda" }]}
          value={[]}
          onChange={() => {}}
        />
      </Menu>,
    );

    await user.click(screen.getByRole("button", { name: /filters/i }));
    const parent = screen.getByRole("menu", { name: /filters/i });
    await user.click(screen.getByRole("menuitem", { name: /brand/i }));
    const flyout = await waitFor(() => {
      const el = document.querySelector("[data-menu-flyout]");
      expect(el).toBeTruthy();
      return el as HTMLElement;
    });
    expect(parent.contains(flyout)).toBe(false);
    expect(document.body.contains(flyout)).toBe(true);
  });
});
