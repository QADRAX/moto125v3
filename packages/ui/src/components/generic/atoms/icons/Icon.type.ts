import type * as React from "react";

/** Shared SVG icon props for generic icon atoms. */
export type IconProps = React.SVGProps<SVGSVGElement> & {
  /** Rendered width/height in px. */
  size?: number;
};
