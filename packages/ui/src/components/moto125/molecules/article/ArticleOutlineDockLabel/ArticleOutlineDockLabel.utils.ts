/** translate3d for the incoming/outgoing label at a given slide phase. */

export function slideY(
  role: "incoming" | "outgoing",
  direction: "up" | "down",
  phase: "idle" | "enter",
): string {
  if (phase === "idle") {
    if (role === "outgoing") return "translate3d(0, 0, 0)";
    return direction === "down"
      ? "translate3d(0, -110%, 0)"
      : "translate3d(0, 110%, 0)";
  }
  if (role === "incoming") return "translate3d(0, 0, 0)";
  return direction === "down"
    ? "translate3d(0, 110%, 0)"
    : "translate3d(0, -110%, 0)";
}
