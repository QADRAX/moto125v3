import type * as React from "react";
import type { PolymorphicProps } from "../../../../types/polymorphic.js";
import type { Sx } from "../../../../utils/sx.js";

export type CardContentOwnProps = {
  className?: string;
  classes?: { root?: string };
  sx?: Sx;
  /** Absolute bottom caption overlay (featured media). */
  overlay?: boolean;
};

export type CardContentProps<C extends React.ElementType = "div"> =
  PolymorphicProps<C, CardContentOwnProps>;
