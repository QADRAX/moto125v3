import type * as React from "react";
import type { PolymorphicProps } from "../../../../types/polymorphic.js";

export type ContainerOwnProps = {
  className?: string;
  classes?: { root?: string };
};

export type ContainerProps<C extends React.ElementType = "div"> =
  PolymorphicProps<C, ContainerOwnProps>;
