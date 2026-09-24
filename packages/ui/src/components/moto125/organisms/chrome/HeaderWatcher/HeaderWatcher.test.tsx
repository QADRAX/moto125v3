import { describe, expect, it, vi, beforeEach, afterEach } from "vitest";
import { renderWithUi } from "../../../../../test/renderWithUi.js";
import { HeaderWatcher } from "./HeaderWatcher.js";

describe("HeaderWatcher", () => {
  beforeEach(() => {
    document.body.innerHTML = '<div id="main-header"></div>';
    vi.stubGlobal(
      "IntersectionObserver",
      vi.fn(() => ({
        observe: vi.fn(),
        disconnect: vi.fn(),
        unobserve: vi.fn(),
      })),
    );
  });

  afterEach(() => {
    document.body.classList.remove("show-compact-header");
    vi.unstubAllGlobals();
  });

  it("mounts without rendering DOM output", () => {
    const { container } = renderWithUi(<HeaderWatcher />);
    expect(container).toBeEmptyDOMElement();
  });
});
