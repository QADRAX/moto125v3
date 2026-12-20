import { describe, expect, it, vi } from "vitest";
import { fireEvent, renderWithUi, screen } from "@/__test__/renderWithUi.js";
import { ScrollRail } from "./ScrollRail.js";

/** jsdom has no layout: 100px of room for 300px of choices. */
function layOut(rail: HTMLElement) {
  Object.defineProperty(rail, "clientWidth", { value: 100 });
  Object.defineProperty(rail, "scrollWidth", { value: 300 });
  fireEvent.scroll(rail);
}

describe("ScrollRail", () => {
  it("is a named group, without arrows when everything fits", () => {
    const { container } = renderWithUi(
      <ScrollRail aria-label="Type">a</ScrollRail>,
    );
    expect(screen.getByRole("group", { name: "Type" })).toHaveTextContent("a");
    expect(container.querySelector("button")).toBeNull();
  });

  it("moves with the arrows, shown only on the sides with more", () => {
    const { container } = renderWithUi(
      <ScrollRail aria-label="Type">a</ScrollRail>,
    );
    const rail = screen.getByRole("group", { name: "Type" });
    const arrows = () => container.querySelectorAll("button");
    layOut(rail);
    expect(arrows()).toHaveLength(1);
    fireEvent.click(arrows()[0]!);
    expect(rail.scrollLeft).toBe(80);
    fireEvent.scroll(rail);
    expect(arrows()).toHaveLength(2);
    rail.scrollLeft = 200;
    fireEvent.scroll(rail);
    expect(arrows()).toHaveLength(1);
  });

  it("follows the mouse, and a drag does not choose", () => {
    const onClick = vi.fn();
    renderWithUi(
      <ScrollRail aria-label="Type">
        <button onClick={onClick}>Naked</button>
      </ScrollRail>,
    );
    const rail = screen.getByRole("group", { name: "Type" });
    const choice = screen.getByRole("button", { name: "Naked" });
    const mouse = (type: string, target: Element, clientX: number) => {
      const event = new MouseEvent(type, { bubbles: true, clientX });
      Object.defineProperty(event, "pointerType", { value: "mouse" });
      fireEvent(target, event);
    };
    mouse("pointerdown", choice, 100);
    mouse("pointermove", choice, 40);
    expect(rail.scrollLeft).toBe(60);
    mouse("pointerup", choice, 40);
    fireEvent.click(choice);
    expect(onClick).not.toHaveBeenCalled();
    // Barely moved: a click.
    mouse("pointerdown", choice, 100);
    mouse("pointermove", choice, 98);
    mouse("pointerup", choice, 98);
    fireEvent.click(choice);
    expect(onClick).toHaveBeenCalledOnce();
  });
});
