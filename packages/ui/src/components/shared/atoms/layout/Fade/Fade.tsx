import type { FadeProps } from "./Fade.type.js";

/** Block wrapper that fades its content in/out with an opacity transition. */
export function Fade({
  visible,
  durationMs,
  easing = "ease",
  children,
}: FadeProps) {
  return (
    <div
      data-fade=""
      data-state={visible ? "open" : "closed"}
      style={{
        opacity: visible ? 1 : 0,
        transition: `opacity ${durationMs}ms ${easing}`,
      }}
    >
      {children}
    </div>
  );
}
