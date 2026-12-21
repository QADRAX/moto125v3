import type { LinkTileProps } from "./LinkTile.type.js";

/** Bordered tile that is one link; hovering lifts it and moves its picture on. */
export function LinkTile({
  href,
  component: Component = "a",
  picture,
  children,
}: LinkTileProps) {
  return (
    <Component
      href={href}
      className="group flex h-full min-w-0 flex-col items-center justify-center gap-2 rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] px-3 py-4 text-center no-underline outline-none transition-[border-color,box-shadow,translate] duration-200 hover:border-[var(--color-primary)] hover:shadow-[var(--shadow-md)] focus-visible:ring-2 focus-visible:ring-[var(--color-focus)] motion-safe:hover:-translate-y-0.5"
    >
      {picture ? (
        <span className="block transition-transform duration-300 ease-out group-hover:translate-x-1 motion-reduce:transition-none">
          {picture}
        </span>
      ) : null}
      {children}
    </Component>
  );
}
