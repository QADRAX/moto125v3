import { describe, expect, it } from "vitest";
import { renderWithUi } from "@/__test__/renderWithUi.js";
import { RaceTrack } from "./RaceTrack.js";

const runner = { src: "/type.png", crop: [0, 0, 10, 10] as const };

describe("RaceTrack", () => {
  it("places the runner along the track", () => {
    const { container } = renderWithUi(
      <RaceTrack position={0.5} runner={runner} />,
    );
    const track = container.querySelector<HTMLElement>("[aria-hidden]")!;
    expect(track.style.getPropertyValue("--x")).toBe("0.5");
    expect(container.querySelector("image")).toHaveAttribute(
      "href",
      "/type.png",
    );
  });

  it("stays empty without a position", () => {
    const { container } = renderWithUi(<RaceTrack runner={runner} />);
    expect(container.querySelector("image")).toBeNull();
  });
});
