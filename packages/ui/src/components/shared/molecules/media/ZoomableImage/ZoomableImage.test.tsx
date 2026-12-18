import { describe, expect, it, vi, afterEach, beforeEach } from "vitest";
import { waitFor, act } from "@testing-library/react";
import { renderWithUi, screen } from "@/__test__/renderWithUi.js";
import { ZoomableImage } from "./ZoomableImage.js";
import {
  clearMediaRevealCache,
  computeMediaDisplaySize,
  provisionalMediaBox,
} from "../../../../../utils/mediaReveal.js";

const preloadMock = vi.fn();

vi.mock("../../../../../utils/mediaReveal.js", async (importOriginal) => {
  const actual =
    await importOriginal<
      typeof import("../../../../../utils/mediaReveal.js")
    >();
  return {
    ...actual,
    MEDIA_REVEAL_MIN_MS: 0,
    MEDIA_REVEAL_DURATION_MS: 5,
    prefersReducedMotion: () => false,
    sleep: (ms: number) =>
      new Promise<void>((resolve) => {
        setTimeout(resolve, ms);
      }),
    preloadImage: (src: string) => preloadMock(src),
  };
});

function mockPreload(width: number, height: number) {
  preloadMock.mockImplementation(async (src: string) => {
    return {
      src,
      naturalWidth: width,
      naturalHeight: height,
      decode: () => Promise.resolve(),
    } as HTMLImageElement;
  });
}

beforeEach(() => {
  clearMediaRevealCache();
  Object.defineProperty(HTMLElement.prototype, "clientWidth", {
    configurable: true,
    get: () => 640,
  });
  mockPreload(800, 400);
});

afterEach(() => {
  vi.restoreAllMocks();
  preloadMock.mockReset();
});

describe("ZoomableImage", () => {
  it("renders image with alt text", async () => {
    renderWithUi(
      <ZoomableImage
        src="https://example.com/photo.jpg"
        alt="Foto demo"
        priority
      />,
    );
    await waitFor(() => {
      expect(
        screen.getByRole("img", { name: "Foto demo" }),
      ).toBeInTheDocument();
    });
  });

  it("shows a provisional skeleton box before reveal", async () => {
    preloadMock.mockImplementation(() => new Promise(() => {}));
    renderWithUi(
      <ZoomableImage
        src="https://example.com/photo.jpg"
        alt="Foto demo"
        priority
      />,
    );
    const img = await waitFor(() =>
      screen.getByRole("img", { name: "Foto demo" }),
    );
    const trigger = img.parentElement as HTMLElement;
    const skeleton = trigger.querySelector(".ui-media-skeleton") as HTMLElement;
    const provisional = provisionalMediaBox(640);
    await waitFor(() => {
      expect(skeleton).toBeTruthy();
      expect(skeleton.style.opacity).toBe("1");
      expect(trigger).toHaveStyle({
        width: `${provisional.width}px`,
        height: `${provisional.height}px`,
      });
    });
    expect(img.style.opacity).toBe("0");
  });

  it("resizes the box to the real display size and fades in", async () => {
    mockPreload(800, 400);
    renderWithUi(
      <ZoomableImage
        src="https://example.com/photo.jpg"
        alt="Foto demo"
        priority
      />,
    );
    const expected = computeMediaDisplaySize(800, 400, 640);

    await waitFor(() => {
      const img = screen.getByRole("img", { name: "Foto demo" });
      const trigger = img.parentElement as HTMLElement;
      const skeleton = trigger.querySelector(
        ".ui-media-skeleton",
      ) as HTMLElement;
      expect(trigger).toHaveStyle({
        width: `${expected.width}px`,
        height: `${expected.height}px`,
      });
      expect(img.style.opacity).toBe("1");
      expect(skeleton.style.opacity).toBe("0");
    });
  });

  it("on src change keeps previous size then resizes once to next", async () => {
    mockPreload(800, 400);
    const { rerender } = renderWithUi(
      <ZoomableImage src="https://example.com/a.jpg" alt="A" priority />,
    );

    const first = computeMediaDisplaySize(800, 400, 640);
    await waitFor(() => {
      const img = screen.getByRole("img", { name: "A" });
      expect(img.parentElement).toHaveStyle({
        width: `${first.width}px`,
        height: `${first.height}px`,
      });
      expect(img.style.opacity).toBe("1");
    });

    mockPreload(320, 640);
    await act(async () => {
      rerender(
        <ZoomableImage src="https://example.com/b.jpg" alt="B" priority />,
      );
    });

    await waitFor(() => {
      const img = screen.getByRole("img");
      expect(img.style.opacity).toBe("0");
      expect(img.parentElement).toHaveStyle({
        width: `${first.width}px`,
        height: `${first.height}px`,
      });
    });

    const second = computeMediaDisplaySize(320, 640, 640);
    await waitFor(
      () => {
        const img = screen.getByRole("img", { name: "B" });
        expect(img.parentElement).toHaveStyle({
          width: `${second.width}px`,
          height: `${second.height}px`,
        });
        expect(img.style.opacity).toBe("1");
      },
      { timeout: 3000 },
    );
  });
});
