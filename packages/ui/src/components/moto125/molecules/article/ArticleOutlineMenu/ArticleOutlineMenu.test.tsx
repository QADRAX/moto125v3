import { describe, expect, it, vi } from "vitest";
import userEvent from "@testing-library/user-event";
import { renderWithUi, screen, waitFor } from "@/__test__/renderWithUi.js";
import { ExclusiveOpenProvider } from "../../../../../hooks/useExclusiveOpen.js";
import { ArticleOutlineMenu } from "./ArticleOutlineMenu.js";
import { MENU_MOTION_MS } from "../../../../generic/molecules/navigation/Menu/Menu.constants.js";

describe("ArticleOutlineMenu", () => {
  it("renders nothing without items", () => {
    const { container } = renderWithUi(
      <ArticleOutlineMenu label="Índice" items={[]} onSelect={() => undefined} />,
    );
    expect(container).toBeEmptyDOMElement();
  });

  it("uses the section label as tooltip and wraps menu rows without ellipsis", async () => {
    const user = userEvent.setup();
    const onSelect = vi.fn();
    renderWithUi(
      <ExclusiveOpenProvider>
        <ArticleOutlineMenu
          label="Índice"
          items={[
            {
              id: "article-start",
              label: "Introducción",
              level: 0,
              kind: "root",
            },
            {
              id: "intro",
              label: "Contexto",
              level: 1,
              kind: "section",
            },
            {
              id: "detalle",
              label: "Detalle",
              level: 2,
              kind: "section",
            },
            { id: "prueba", label: "Prueba", level: 1, kind: "section" },
          ]}
          activeId="article-start"
          activeIndex={0}
          onSelect={onSelect}
        />
      </ExclusiveOpenProvider>,
    );

    const trigger = screen.getByRole("button", { name: "Introducción" });
    expect(trigger).toBeTruthy();
    expect(trigger.getAttribute("title")).toBe("Introducción");
    expect(trigger.getAttribute("title")).not.toMatch(/Índice:/);

    await user.click(trigger);
    await waitFor(
      () => {
        expect(screen.getByRole("option", { name: /Detalle/i })).toBeTruthy();
      },
      { timeout: MENU_MOTION_MS + 200 },
    );

    expect(screen.queryByText("✓")).toBeNull();
    expect(screen.getByRole("option", { name: /·\s*Detalle/i })).toBeTruthy();

    await user.click(screen.getByRole("option", { name: /Prueba/i }));
    expect(onSelect).toHaveBeenCalledWith("prueba");
  });
});
