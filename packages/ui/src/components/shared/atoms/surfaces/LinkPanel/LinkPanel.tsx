import { ChevronRightIcon } from "../../icons/ChevronRightIcon.js";
import type { LinkPanelProps } from "./LinkPanel.type.js";
import {
  linkPanelPictureVariants,
  linkPanelVariants,
} from "./LinkPanel.variants.js";

/** Wide panel that is one link: picture at the side, text and where it leads. */
export function LinkPanel({
  href,
  component: Component = "a",
  picture,
  layout,
  cue,
  footer,
  children,
}: LinkPanelProps) {
  return (
    <Component
      href={href}
      className={linkPanelVariants({ layout, withPicture: Boolean(picture) })}
    >
      {picture ? (
        <div className={linkPanelPictureVariants({ layout })}>{picture}</div>
      ) : null}
      <div className="flex min-w-0 flex-col justify-center gap-4 p-4 sm:p-6">
        {children}
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
          {footer}
          <span className="inline-flex items-center gap-1 font-heading text-sm font-bold uppercase leading-none tracking-[var(--tracking-wide-1)] text-[var(--color-primary-text)] group-hover:underline group-hover:underline-offset-4">
            {cue}
            <span className="transition-transform duration-200 motion-safe:group-hover:translate-x-1">
              <ChevronRightIcon size={16} />
            </span>
          </span>
        </div>
      </div>
    </Component>
  );
}
