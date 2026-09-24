import type * as React from "react";
import type { PolymorphicProps } from "../../../../types/polymorphic.js";
import type { Sx } from "../../../../utils/sx.js";
import type { DialogVariantProps } from "./Dialog.variants.js";

export type DialogOwnProps = DialogVariantProps & {
  className?: string;
  classes?: { root?: string };
  sx?: Sx;
  open?: boolean;
  onClose?: () => void;
  /** When true, renders Overlay backdrop via Portal sibling responsibility of caller. */
  "aria-label"?: string;
};

export type DialogProps<C extends React.ElementType = "div"> = PolymorphicProps<
  C,
  DialogOwnProps
>;
