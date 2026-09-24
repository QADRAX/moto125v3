import type * as React from "react";
import type { CreateSlotsAndSlotProps } from "../../../../../types/slots.js";
import type { SectionHeaderSlotMap } from "./SectionHeader.styles.js";

/**
 * Props for {@link SectionHeader}: section title row with optional trailing action.
 */
export type SectionHeaderOwnProps = {
  /** Trailing control (e.g. “Ver más” link). */
  action?: React.ReactNode;
  /** Section title (rendered as heading). */
  children?: React.ReactNode;
};

export type SectionHeaderProps = SectionHeaderOwnProps &
  CreateSlotsAndSlotProps<SectionHeaderSlotMap>;
