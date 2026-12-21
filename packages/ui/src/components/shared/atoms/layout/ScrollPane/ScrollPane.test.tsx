import { expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { ScrollPane } from "./ScrollPane.js";

const mouse = (type: string, target: Element | Window, clientY: number) => {
  const event = new MouseEvent(type, { bubbles: true, clientY });
  Object.defineProperty(event, "pointerType", { value: "mouse" });
  fireEvent(target, event);
};

it("follows a mouse drag, and the release of a drag does not follow the link", () => {
  const onClick = vi.fn((event: React.MouseEvent) => event.preventDefault());
  render(
    <ScrollPane aria-label="Lista">
      <a href="#uno" onClick={onClick}>
        Uno
      </a>
    </ScrollPane>,
  );
  const pane = screen.getByLabelText("Lista");
  const link = screen.getByRole("link", { name: "Uno" });
  mouse("pointerdown", link, 200);
  mouse("pointermove", link, 120);
  expect(pane.scrollTop).toBe(80);
  mouse("pointerup", link, 120);
  fireEvent.click(link);
  expect(onClick).not.toHaveBeenCalled();
  // Barely moved: a click.
  mouse("pointerdown", link, 200);
  mouse("pointermove", link, 198);
  mouse("pointerup", link, 198);
  fireEvent.click(link);
  expect(onClick).toHaveBeenCalledTimes(1);
});
