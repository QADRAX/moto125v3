import { describe, expect, it } from "vitest";
import { renderWithUi, screen } from "@/__test__/renderWithUi.js";
import { Button } from "./Button.js";

describe("Button", () => {
  it("renders a button with accessible name", () => {
    renderWithUi(<Button>Save</Button>);
    expect(screen.getByRole("button", { name: "Save" })).toBeInTheDocument();
  });

  it("applies contained variant styles", () => {
    renderWithUi(<Button variant="contained">Save</Button>);
    const btn = screen.getByRole("button", { name: "Save" });
    expect(btn.className).toContain("var(--color-primary)");
  });

  it("applies outlined variant with border and surface", () => {
    renderWithUi(<Button variant="outlined">Save</Button>);
    const btn = screen.getByRole("button", { name: "Save" });
    expect(btn.className).toContain("border");
    expect(btn.className).toContain("var(--color-surface)");
  });

  it("applies text variant without filled background", () => {
    renderWithUi(<Button variant="text">Save</Button>);
    const btn = screen.getByRole("button", { name: "Save" });
    expect(btn.className).toContain("bg-transparent");
  });

  it("slants the main action, without border nor round corners", () => {
    renderWithUi(<Button variant="action">Save</Button>);
    const { className } = screen.getByRole("button", { name: "Save" });
    expect(className).toContain("-skew-x-12");
    expect(className).toContain("text-white");
    expect(className).not.toContain("rounded-md");
  });

  it("applies size classes", () => {
    renderWithUi(<Button size="large">Save</Button>);
    const btn = screen.getByRole("button", { name: "Save" });
    expect(btn.className).toMatch(/text-base|px-4/);
  });

  it("maps color=default via compound variants to heading token", () => {
    renderWithUi(
      <Button variant="contained" color="default" focusRing="none">
        Save
      </Button>,
    );
    const btn = screen.getByRole("button", { name: "Save" });
    expect(btn.className).toMatch(/bg-\[var\(--color-heading\)\]/);
    expect(btn.className).not.toMatch(/bg-\[var\(--color-primary\)\]/);
  });

  it("sets disabled on the native button", () => {
    renderWithUi(
      <Button disabled variant="contained">
        Save
      </Button>,
    );
    expect(screen.getByRole("button", { name: "Save" })).toBeDisabled();
  });
});
