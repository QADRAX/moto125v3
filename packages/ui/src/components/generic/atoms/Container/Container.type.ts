import type * as React from "react";
import type { PolymorphicProps } from "../../../../types/polymorphic.js";
import type { ContainerVariantProps } from "./Container.util.js";

export type ContainerOwnProps = ContainerVariantProps & {
  className?: string;
  classes?: { root?: string };
};

export type ContainerProps<C extends React.ElementType = "div"> =
  PolymorphicProps<C, ContainerOwnProps>;
