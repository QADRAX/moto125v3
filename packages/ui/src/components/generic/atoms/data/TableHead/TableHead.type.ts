import type * as React from "react";
import type { PolymorphicProps } from "../../../../../types/polymorphic.js";
import type { Sx } from "../../../../../utils/sx.js";

export type TableHeadOwnProps = { className?: string; sx?: Sx };
export type TableHeadProps<C extends React.ElementType = "thead"> =
  PolymorphicProps<C, TableHeadOwnProps>;

export type TableBodyOwnProps = { className?: string; sx?: Sx };
export type TableBodyProps<C extends React.ElementType = "tbody"> =
  PolymorphicProps<C, TableBodyOwnProps>;
