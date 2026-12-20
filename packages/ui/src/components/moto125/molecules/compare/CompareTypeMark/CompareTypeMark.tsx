import { typeSilhouette } from "../../../../../utils/compare/silhouette.js";
import { Silhouette } from "../../../../shared/atoms/media/Silhouette/Silhouette.js";
import type { CompareTypeMarkProps } from "./CompareTypeMark.type.js";

/** Type drawing; its name goes beside it. */
export function CompareTypeMark({
  type,
  size = "sm",
  reveal,
}: CompareTypeMarkProps) {
  const drawing = typeSilhouette(type);
  return drawing ? (
    <Silhouette {...drawing} size={size} reveal={reveal} />
  ) : null;
}
