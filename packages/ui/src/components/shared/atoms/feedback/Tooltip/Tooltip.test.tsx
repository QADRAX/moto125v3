import { describe, expect, it } from "vitest";
import { renderWithUi, screen, userEvent } from "@/__test__/renderWithUi.js";
import { Tooltip } from "./Tooltip.js";
import { bubblePosition } from "./Tooltip.utils.js";

const setup = () => {
  const user = userEvent.setup();
  renderWithUi(
    <Tooltip label="Euro 5">
      <span>icon</span>
    </Tooltip>,
  );
  return { user, trigger: screen.getByRole("button", { name: "Euro 5" }) };
};
const bubble = () => screen.queryByRole("tooltip");

describe("Tooltip", () => {
  it("shows while the mouse is over", async () => {
    const { user, trigger } = setup();
    expect(bubble()).toBeNull();
    await user.hover(trigger);
    expect(bubble()).toHaveTextContent("Euro 5");
    await user.unhover(trigger);
    expect(bubble()).toBeNull();
  });

  it("opens and closes with a tap, also elsewhere", async () => {
    const { user, trigger } = setup();
    const tap = (target: Element) => user.pointer({ keys: "[TouchA]", target });
    await tap(trigger);
    expect(bubble()).not.toBeNull();
    await tap(trigger);
    expect(bubble()).toBeNull();
    await tap(trigger);
    await tap(document.body);
    expect(bubble()).toBeNull();
  });

  it("opens with the keyboard and closes with Escape", async () => {
    const { user } = setup();
    await user.tab();
    await user.keyboard("{Enter}");
    expect(bubble()).not.toBeNull();
    await user.keyboard("{Escape}");
    expect(bubble()).toBeNull();
  });

  it("stays inside the window", () => {
    const size = { width: 100, height: 30 };
    const at = (top: number, left: number) =>
      bubblePosition({ top, bottom: top + 20, left, width: 20 }, size, 390);
    expect(at(200, 100)).toEqual({ top: 164, left: 60 });
    expect(at(10, 0)).toEqual({ top: 36, left: 8 });
    expect(at(200, 370)).toEqual({ top: 164, left: 282 });
  });
});
