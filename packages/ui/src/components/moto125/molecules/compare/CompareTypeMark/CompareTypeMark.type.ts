import type { CompareType } from "../../../../../utils/compare/types.js";
import type { SilhouetteOwnProps } from "../../../../shared/atoms/media/Silhouette/Silhouette.type.js";

export type CompareTypeMarkOwnProps = {
  type?: CompareType;
  size?: SilhouetteOwnProps["size"];
  /** Placeholder while it loads; only for what opens after the page. */
  reveal?: boolean;
};

export type CompareTypeMarkProps = CompareTypeMarkOwnProps;
