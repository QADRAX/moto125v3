import { describe, expect, it, vi } from "vitest";
import { fireEvent } from "@testing-library/react";
import { renderWithUi, screen } from "@/__test__/renderWithUi.js";
import { ZoomFrame } from "./ZoomFrame.js";

const styles = {
  frameStyle: { maxWidth: "100%" as const },
  imageStyle: { opacity: 1, transition: "none" },
  skeletonStyle: { opacity: 0, transition: "none" },
};

describe("ZoomFrame", () => {
  it("renders the image with alt and lazy loading by default", () => {
    renderWithUi(
      <ZoomFrame src="/a.jpg" alt="Moto" onActivate={() => {}} {...styles} />,
    );
    const img = screen.getByAltText("Moto") as HTMLImageElement;
    expect(img.getAttribute("loading")).toBe("lazy");
    expect(img.draggable).toBe(false);
  });

  it("activates on click and on Enter/Space", () => {
    const onActivate = vi.fn();
    renderWithUi(
      <ZoomFrame src="/a.jpg" alt="Moto" onActivate={onActivate} {...styles} />,
    );
    const trigger = screen.getByRole("button");
    fireEvent.click(trigger);
    fireEvent.keyDown(trigger, { key: "Enter" });
    fireEvent.keyDown(trigger, { key: " " });
    fireEvent.keyDown(trigger, { key: "a" });
    expect(onActivate).toHaveBeenCalledTimes(3);
  });

  it("loads eagerly with priority", () => {
    renderWithUi(
      <ZoomFrame
        src="/a.jpg"
        alt="Moto"
        priority
        onActivate={() => {}}
        {...styles}
      />,
    );
    expect(screen.getByAltText("Moto").getAttribute("loading")).toBe("eager");
  });
});
