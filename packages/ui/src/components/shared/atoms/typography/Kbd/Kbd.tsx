import type { KbdProps } from "./Kbd.type.js";

/** Keyboard key cap. */
export function Kbd({ children }: KbdProps) {
  return (
    <kbd className="inline-flex h-5 min-w-5 shrink-0 items-center justify-center rounded border border-[var(--color-border)] bg-[var(--color-surface)] px-1 font-body text-xs leading-none text-[var(--color-muted)]">
      {children}
    </kbd>
  );
}
