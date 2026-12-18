import { describe, expect, it } from "vitest";
import * as React from "react";
import { resolveSlots } from "./useSlots.js";

function RootDefault(props: {
  className?: string;
  sx?: { gap?: string };
  id?: string;
}) {
  return React.createElement("div", props);
}
function TitleDefault(props: { level?: number; className?: string }) {
  return React.createElement("h2", props);
}

const styles = {
  slots: {
    root: RootDefault,
    title: TitleDefault,
  },
  slotProps: {
    root: { sx: { gap: "md" }, id: "root-default" },
    title: { level: 2 as const },
  },
};

describe("resolveSlots / useSlots", () => {
  it("resolves default Components and merges style defaults", () => {
    const slot = resolveSlots(styles, {});
    expect(slot.root.Component).toBe(RootDefault);
    expect(slot.root.props).toEqual({ sx: { gap: "md" }, id: "root-default" });
    expect(slot.title.props).toEqual({ level: 2 });
  });

  it("applies consumer slotOverrides and host className/sx on root", () => {
    function CustomRoot(props: { className?: string; sx?: { gap?: string } }) {
      return React.createElement("section", props);
    }
    const slot = resolveSlots(styles, {
      slots: { root: CustomRoot },
      className: "host",
      sx: { gap: "lg" },
      slotProps: { title: { level: 3 }, root: { className: "override" } },
    });
    expect(slot.root.Component).toBe(CustomRoot);
    expect(slot.root.props.className).toContain("host");
    expect(slot.root.props.className).toContain("override");
    expect(slot.root.props.sx).toEqual({ gap: "lg" });
    expect(slot.title.props.level).toBe(3);
  });

  it("merges extras before consumer slotProps", () => {
    const slot = resolveSlots(styles, {
      extras: { root: { id: "from-extras" } },
      slotProps: { root: { id: "from-consumer" } },
    });
    expect(slot.root.props.id).toBe("from-consumer");
  });
});
