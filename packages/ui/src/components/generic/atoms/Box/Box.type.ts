import type * as React from "react";
import type { PolymorphicProps } from "../../../../types/polymorphic.js";
import type { Sx } from "../../../../utils/sx.js";
import type { BoxVariantProps } from "./Box.util.js";

export type BoxOwnProps = BoxVariantProps & {
  /** Escape hatch — prefer `variant` / `sx`. */
  className?: string;
  classes?: { root?: string };
  /** Semantic layout tokens (Tailwind stays inside the atom). */
  sx?: Sx;
};

export type BoxProps<C extends React.ElementType = "div"> = PolymorphicProps<
  C,
  BoxOwnProps
>;
