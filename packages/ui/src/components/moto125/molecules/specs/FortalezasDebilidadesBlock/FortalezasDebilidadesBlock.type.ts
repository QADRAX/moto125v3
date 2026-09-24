import type { Box } from "../../../../generic/atoms/layout/Box/Box.js";
import type { Text } from "../../../../generic/atoms/typography/Text/Text.js";
import type { SectionHeader } from "../../../../generic/molecules/content/SectionHeader/SectionHeader.js";
import type { CreateSlotsAndSlotProps } from "../../../../../types/slots.js";

/** Single pro or con row from CMS. */
export type FortalezaDebilidadItem = {
  id: number;
  value: string;
};

type FortalezasDebilidadesBlockSlotMap = {
  root: typeof Box;
  header: typeof SectionHeader;
  table: typeof Box;
};

/**
 * Props for {@link FortalezasDebilidadesBlock}: side-by-side pros/contras table.
 */
export type FortalezasDebilidadesBlockOwnProps = {
  fortalezas?: FortalezaDebilidadItem[] | null;
  debilidades?: FortalezaDebilidadItem[] | null;
  title?: string;
  className?: string;
};

export type FortalezasDebilidadesBlockProps =
  FortalezasDebilidadesBlockOwnProps &
    CreateSlotsAndSlotProps<FortalezasDebilidadesBlockSlotMap>;
