import { describe, expect, it } from "vitest";
import { renderWithUi } from "@/__test__/renderWithUi.js";
import { Fade } from "./Fade.js";

describe("Fade", () => {
  it("is transparent and closed while not visible", () => {
    const { container } = renderWithUi(
      <Fade visible={false} durationMs={200}>
        hola
      </Fade>,
    );
    const el = container.firstElementChild as HTMLElement;
    expect(el.dataset.state).toBe("closed");
    expect(el.style.opacity).toBe("0");
    expect(el.style.transition).toContain("200ms");
  });

  it("is opaque and open when visible", () => {
    const { container } = renderWithUi(
      <Fade visible durationMs={200} easing="linear">
        hola
      </Fade>,
    );
    const el = container.firstElementChild as HTMLElement;
    expect(el.dataset.state).toBe("open");
    expect(el.style.opacity).toBe("1");
    expect(el.textContent).toBe("hola");
  });
});
