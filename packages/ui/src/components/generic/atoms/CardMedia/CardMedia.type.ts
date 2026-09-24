import type * as React from "react";
import type { PolymorphicProps } from "../../../../types/polymorphic.js";
import type { Sx } from "../../../../utils/sx.js";

export type CardMediaOwnProps = {
  className?: string;
  classes?: { root?: string };
  sx?: Sx;
};

export type CardMediaProps<C extends React.ElementType = "div"> =
  PolymorphicProps<C, CardMediaOwnProps>;
