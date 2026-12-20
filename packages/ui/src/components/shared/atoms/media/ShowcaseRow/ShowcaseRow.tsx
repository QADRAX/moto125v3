import { cn } from "../../../../../utils/cn.js";
import { LogoBox } from "../LogoBox/LogoBox.js";
import type { ShowcaseRowProps } from "./ShowcaseRow.type.js";
import { slidesAround } from "./ShowcaseRow.utils.js";
import {
  showcaseRowVariants,
  showcaseSlideVariants,
} from "./ShowcaseRow.variants.js";

/** Pictures side by side that change one at a time. */
export function ShowcaseRow({
  columns,
  mark,
  onHoverChange,
}: ShowcaseRowProps) {
  return (
    <div
      className={showcaseRowVariants({
        columns: Math.min(Math.max(columns.length, 2), 4) as 2 | 3 | 4,
      })}
      onPointerEnter={(event) =>
        event.pointerType === "mouse" && onHoverChange?.(true)
      }
      onPointerLeave={() => onHoverChange?.(false)}
    >
      {columns.map((column, i) => (
        <div
          key={i}
          className={cn(
            "relative grid min-w-0 border-[var(--color-border)] px-3 sm:px-5",
            i % 2 ? "border-l" : i > 0 && "md:border-l",
          )}
        >
          {i > 0 ? (
            <span
              aria-hidden="true"
              className={cn(
                "absolute top-[38%] left-0 -translate-1/2 bg-[var(--color-surface)] py-1 font-heading text-sm font-bold text-[var(--color-primary-text)] uppercase",
                i % 2 === 0 && "hidden md:block",
              )}
            >
              {mark}
            </span>
          ) : null}
          {slidesAround(column).map(({ slide, shown }) => (
            <div
              key={slide.id}
              aria-hidden={!shown}
              className={showcaseSlideVariants({ shown })}
            >
              <img
                src={slide.src}
                alt=""
                className="aspect-[8/5] w-full object-contain object-bottom"
              />
              {slide.logo ? (
                <span className="mt-2 flex h-10">
                  <LogoBox {...slide.logo} size="lg" centered decorative />
                </span>
              ) : null}
              <span className="font-heading text-[15px] leading-tight font-bold text-[var(--color-heading)] uppercase md:text-lg md:leading-tight">
                {slide.name}
              </span>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}
