import { SpecIcon } from "../../icons/SpecIcon.js";
import type { StampLinkProps } from "./StampLink.type.js";

/** Seal over a picture (such as "Probada") that leads to where it is shown. */
export function StampLink({
  href,
  label,
  detail,
  ariaLabel,
  component: Component = "a",
}: StampLinkProps) {
  return (
    <Component
      href={href}
      aria-label={ariaLabel}
      title={ariaLabel}
      className="inline-flex items-center gap-1 bg-[var(--color-primary)] px-1.5 py-1 font-heading text-[11px] font-bold uppercase leading-none tracking-[var(--tracking-wide-1)] text-[var(--color-on-primary)] no-underline shadow-[var(--shadow-md)] outline-none transition-[filter] hover:brightness-110 focus-visible:ring-2 focus-visible:ring-[var(--color-focus)]"
    >
      <SpecIcon name="check" size={13} strokeWidth={2.6} />
      {label}
      {detail ? (
        <span className="hidden whitespace-pre @min-[15rem]:inline">
          {detail}
        </span>
      ) : null}
    </Component>
  );
}
