import type { ArticlePrestaciones } from "@moto125/domain-types";
import type { Box } from "../../../../generic/atoms/layout/Box/Box.js";
import type { Text } from "../../../../generic/atoms/typography/Text/Text.js";
import type { SectionHeader } from "../../../../generic/molecules/content/SectionHeader/SectionHeader.js";

/**
 * Props for {@link PrestacionesBlock}: moto125 bench-test metrics table/cards.
 */
export type PrestacionesBlockOwnProps = {
  prestaciones: ArticlePrestaciones | Record<string, string | undefined | null>;
  className?: string;
};

export type PrestacionesBlockProps = PrestacionesBlockOwnProps;
