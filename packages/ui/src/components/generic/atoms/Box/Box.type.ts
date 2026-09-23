import type * as React from "react";
import type { PolymorphicProps } from "../../../../types/polymorphic.js";

export type BoxOwnProps = {
  className?: string;
  classes?: { root?: string };
};

export type BoxProps<C extends React.ElementType = "div"> = PolymorphicProps<
  C,
  BoxOwnProps
>;
