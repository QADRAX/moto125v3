import * as React from "react";

/** Just below where a docked section jump lands (`scrollMargin="dock"`). */
export const SECTION_READING_LINE_PX = 168;

/**
 * Id of the section being read: the last one whose top crossed the reading
 * line, or the last one when the page cannot scroll any further.
 */
export function resolveActiveSection(
  ids: readonly string[],
  line = SECTION_READING_LINE_PX,
): string | null {
  const present = ids.filter((id) => document.getElementById(id) != null);
  if (present.length === 0) return null;

  const root = document.documentElement;
  const atEnd =
    window.scrollY > 0 &&
    window.scrollY + window.innerHeight >= root.scrollHeight - 2;
  if (atEnd) return present[present.length - 1]!;

  const crossed = present.filter(
    (id) => document.getElementById(id)!.getBoundingClientRect().top <= line,
  );
  return crossed[crossed.length - 1] ?? present[0]!;
}

/** Scroll-spy over in-page sections. */
export function useActiveSection(ids: readonly string[]): string | null {
  const key = ids.join("|");
  const [active, setActive] = React.useState<string | null>(ids[0] ?? null);

  React.useEffect(() => {
    const list = key ? key.split("|") : [];
    let frame = 0;
    const update = () => {
      frame = 0;
      setActive(resolveActiveSection(list));
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [key]);

  return active;
}
