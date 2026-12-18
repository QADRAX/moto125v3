import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen, userEvent } from "@/__test__/renderWithUi.js";
import { useModalLayer } from "./useModalLayer.js";

function Layer({ name, onClose }: { name: string; onClose: () => void }) {
  const [node, setNode] = React.useState<HTMLElement | null>(null);
  useModalLayer({ open: true, node, onClose });
  return (
    <div ref={setNode}>
      <button>{name}</button>
    </div>
  );
}

describe("useModalLayer", () => {
  it("only the top layer answers Escape, and scroll unlocks at the end", async () => {
    const closeBottom = vi.fn();
    const closeTop = vi.fn();
    const { rerender } = render(<Layer name="bottom" onClose={closeBottom} />);
    rerender(
      <>
        <Layer key="b" name="bottom" onClose={closeBottom} />
        <Layer key="t" name="top" onClose={closeTop} />
      </>,
    );
    expect(document.body.style.overflow).toBe("hidden");
    expect(screen.getByRole("button", { name: "top" })).toHaveFocus();
    await userEvent.keyboard("{Escape}");
    expect(closeTop).toHaveBeenCalledOnce();
    expect(closeBottom).not.toHaveBeenCalled();
    rerender(<></>);
    expect(document.body.style.overflow).toBe("");
  });
});
