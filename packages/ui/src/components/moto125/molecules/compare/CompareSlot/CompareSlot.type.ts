import type { UiMessages } from "../../../../../messages/types.js";
import type { UiLinkComponent } from "../../../../../types/link.js";
import type { CompareWinKey } from "../../../../../utils/compare/rank.js";
import type { CompareMoto } from "../../../../../utils/compare/types.js";
import type { CompareMotoTraitsOwnProps } from "../CompareMotoTraits/CompareMotoTraits.type.js";

export type CompareSlotOwnProps = {
  moto: CompareMoto;
  wins: CompareWinKey[];
  /** Page without this moto. */
  removeHref: string;
  labels: Pick<UiMessages["compare"], "remove" | "noPrice" | "wins"> &
    CompareMotoTraitsOwnProps["labels"];
  Link: UiLinkComponent;
};

export type CompareSlotProps = CompareSlotOwnProps;
