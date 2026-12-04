import { describe, expect, it, vi, afterEach, beforeEach } from "vitest";
import { fireEvent, waitFor, act } from "@testing-library/react";
import { renderWithUi, screen } from "@/__test__/renderWithUi.js";
import { clearMediaRevealCache } from "../../../../../utils/mediaReveal.js";
import { Image } from "./Image.js";

function getImg() {
  return screen.getByRole("img", { name: "Photo" });
}

function mockIntersectionObserverImmediate() {
  class MockIO {
    readonly callback: IntersectionObserverCallback;
    constructor(callback: IntersectionObserverCallback) {
      this.callback = callback;
    }
    observe(target: Element) {
      this.callback(
        [
          {
            isIntersecting: true,
            target,
            intersectionRatio: 1,
          } as IntersectionObserverEntry,
        ],
        this as unknown as IntersectionObserver,
      );
    }
    unobserve() {}
    disconnect() {}
    takeRecords(): IntersectionObserverEntry[] {
      return [];
    }
    root = null;
    rootMargin = "";
    thresholds = [];
  }
  vi.stubGlobal("IntersectionObserver", MockIO);
}

beforeEach(() => {
  clearMediaRevealCache();
  mockIntersectionObserverImmediate();
  vi.stubGlobal(
    "requestAnimationFrame",
    (cb: FrameRequestCallback) =>
      setTimeout(() => cb(0), 0) as unknown as number,
  );
  vi.stubGlobal("cancelAnimationFrame", (id: number) => clearTimeout(id));
});

afterEach(() => {
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

describe("Image", () => {
  it("renders img with alt text", async () => {
    renderWithUi(<Image src="/photo.jpg" alt="Bike" />);
    await waitFor(() => {
      expect(screen.getByRole("img", { name: "Bike" })).toHaveAttribute(
        "src",
        "/photo.jpg",
      );
    });
  });

  it("applies cover fit class", async () => {
    renderWithUi(<Image src="/photo.jpg" alt="Photo" fit="cover" />);
    await waitFor(() => {
      expect(getImg().className).toContain("object-cover");
    });
  });

  it("applies aspect ratio class", async () => {
    renderWithUi(<Image src="/photo.jpg" alt="Photo" aspectRatio="video" />);
    await waitFor(() => {
      expect(getImg().className).toContain("aspect-video");
    });
  });

  it("applies full width when requested", async () => {
    renderWithUi(<Image src="/photo.jpg" alt="Photo" fullWidth />);
    await waitFor(() => {
      expect(getImg().className).toContain("w-full");
    });
  });

  it("stays hidden with reveal until load, then eases in after paint", async () => {
    renderWithUi(<Image src="/photo.jpg" alt="Photo" revealMinMs={0} />);
    const img = await waitFor(() => getImg() as HTMLImageElement);
    expect(img.style.opacity).toBe("0");

    Object.defineProperty(img, "naturalWidth", {
      configurable: true,
      value: 800,
    });
    Object.defineProperty(img, "naturalHeight", {
      configurable: true,
      value: 600,
    });
    img.decode = () => Promise.resolve();

    await act(async () => {
      fireEvent.load(img);
    });

    await waitFor(() => {
      expect(img.style.opacity).toBe("1");
    });
  });

  it("skips reveal when reveal={false}", () => {
    renderWithUi(<Image src="/logo.svg" alt="Photo" reveal={false} />);
    const img = getImg();
    expect(img.style.opacity).toBe("");
    expect(img).toHaveAttribute("src", "/logo.svg");
  });
});
