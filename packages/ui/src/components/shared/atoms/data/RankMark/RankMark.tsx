import { cn } from "../../../../../utils/cn.js";
import { RANK_MARK_PODIUM, RANK_MARK_REST } from "./RankMark.constants.js";
import type { RankMarkProps } from "./RankMark.type.js";

/** Place in a ranking, the same square for all; the podium in gold, silver and bronze. */
export function RankMark({ position }: RankMarkProps) {
  return (
    <span
      className={cn(
        "inline-flex size-9 shrink-0 items-center justify-center font-heading text-lg leading-none font-bold tabular-nums",
        RANK_MARK_PODIUM[position] ?? RANK_MARK_REST,
      )}
    >
      {position}
    </span>
  );
}
