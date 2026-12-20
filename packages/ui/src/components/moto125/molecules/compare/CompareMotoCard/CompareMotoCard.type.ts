import type { UiMessages } from "../../../../../messages/types.js";
import type { UiLinkComponent } from "../../../../../types/link.js";
import type { CompareMoto } from "../../../../../utils/compare/types.js";

export type CompareMotoCardOwnProps = {
  moto: CompareMoto;
  /** Comparison including this moto. */
  href: string;
  onSelect?: () => void;
  labels: Pick<UiMessages["compare"], "noPrice"> & { tested: string };
  Link: UiLinkComponent;
};

export type CompareMotoCardProps = CompareMotoCardOwnProps;
