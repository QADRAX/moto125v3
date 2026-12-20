import { cn } from "../../../../../utils/cn.js";
import { Silhouette } from "../../media/Silhouette/Silhouette.js";
import type { RaceTrackProps } from "./RaceTrack.type.js";

/**
 * Race lane, from the runner whole at the start to its nose on the line. The track is decorative: the result must
 * also say who won and by how much.
 */
export function RaceTrack({
  position,
  runner,
  highlight = false,
  label,
  gauge,
  result,
}: RaceTrackProps) {
  return (
    <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3 border-t border-[var(--color-border)] pt-2.5 first:border-t-0 md:grid-cols-[200px_minmax(0,1fr)_128px] md:gap-x-4 md:pt-0">
      <div className="min-w-0 md:col-start-1">{label}</div>
      <div className="col-span-full row-start-2 flex items-center gap-2 md:col-start-2 md:col-end-3 md:row-start-1 md:gap-3">
        {gauge}
        <span
          aria-hidden="true"
          className="relative block h-16 [--runner:66px] min-w-0 flex-1 overflow-hidden bg-[repeating-linear-gradient(90deg,var(--color-border-strong)_0_14px,transparent_14px_32px)] bg-[length:100%_2px] bg-[position:0_70%] bg-no-repeat md:h-20 md:[--runner:84px]"
          style={{ ["--x" as string]: position ?? 0 }}
        >
          <span className="absolute inset-y-0 right-0 w-3 bg-[conic-gradient(#fff_25%,var(--color-heading)_0_50%,#fff_0_75%,var(--color-heading)_0)] bg-[length:12px_12px]" />
          {position != null ? (
            <>
              <span
                className={cn(
                  "absolute bottom-[22px] left-0 h-1 w-[calc((100%_-_12px_-_var(--runner))*var(--x))] bg-linear-to-r from-transparent md:bottom-[26px]",
                  highlight
                    ? "to-[var(--color-primary)]"
                    : "to-[var(--color-border-strong)]",
                )}
              />
              <span className="absolute bottom-5 left-[calc((100%_-_12px_-_var(--runner))*var(--x))] h-[42px] w-(--runner) md:bottom-[22px] md:h-[54px]">
                {runner ? (
                  <Silhouette
                    {...runner}
                    tint={highlight ? "primary" : undefined}
                    align="end"
                  />
                ) : (
                  <span
                    className={cn(
                      "absolute right-0 bottom-0 block size-4 rounded-full",
                      highlight
                        ? "bg-[var(--color-primary)]"
                        : "bg-[var(--color-heading)]",
                    )}
                  />
                )}
              </span>
            </>
          ) : null}
        </span>
      </div>
      <div className="text-right md:col-start-3">{result}</div>
    </div>
  );
}
