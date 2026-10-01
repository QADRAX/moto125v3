import type * as React from "react";

export type PolymorphicProps<
  C extends React.ElementType,
  Own = object,
> = Own & {
  component?: C;
} & Omit<
  React.ComponentPropsWithRef<C>,
  keyof Own | "component" | "className"
>;

export type OverrideProps<M extends React.ElementType, P = object> = P &
  Omit<React.ComponentPropsWithRef<M>, keyof P | "className">;
