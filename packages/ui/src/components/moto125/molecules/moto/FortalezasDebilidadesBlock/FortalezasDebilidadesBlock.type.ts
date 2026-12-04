import type { Box } from "../../../../shared/atoms/layout/Box/Box.js";
import type { Text } from "../../../../shared/atoms/typography/Text/Text.js";
import type { SectionHeader } from "../../../../shared/molecules/content/SectionHeader/SectionHeader.js";

/** Single pro or con row from CMS. */
export type FortalezaDebilidadItem = {
  id: number;
  value: string;
};

/**
 * Props for {@link FortalezasDebilidadesBlock}: side-by-side pros/contras table.
 */
export type FortalezasDebilidadesBlockOwnProps = {
  fortalezas?: FortalezaDebilidadItem[] | null;
  debilidades?: FortalezaDebilidadItem[] | null;
  title?: string;
};

export type FortalezasDebilidadesBlockProps =
  FortalezasDebilidadesBlockOwnProps;
