import type { Sx } from "../../../../../utils/sx.js";
import type { CreateSlotsAndSlotProps } from "../../../../../types/slots.js";
import type { SectionTypeHeaderSlotMap } from "./SectionTypeHeader.styles.js";

export type SectionTypeHeaderOwnProps = {
  icon?: string;
  label: string;
  count: number;
  href: string;
  className?: string;
  sx?: Sx;
};

export type SectionTypeHeaderProps = SectionTypeHeaderOwnProps &
  CreateSlotsAndSlotProps<SectionTypeHeaderSlotMap>;
