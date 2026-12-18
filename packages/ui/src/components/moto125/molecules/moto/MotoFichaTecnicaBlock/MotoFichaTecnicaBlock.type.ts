import type { MotoFichaTecnica } from "@moto125/domain-types";
import type { UiMessages } from "../../../../../messages/types.js";

/** Copy for {@link MotoFichaTecnicaBlock}, passed down by the parent organism. */
export type MotoFichaTecnicaLabels = Pick<
  UiMessages["fichaTecnica"],
  "title" | "empty" | "sections"
> & {
  /** Fallback for empty values (`m.common.noData`). */
  noData: string;
};

export type MotoFichaTecnicaBlockOwnProps = {
  ficha?: MotoFichaTecnica | null;
  labels: MotoFichaTecnicaLabels;
  /** Anchor id used by the page's section links. */
  id?: string;
};

export type MotoFichaTecnicaBlockProps = MotoFichaTecnicaBlockOwnProps;
