import type { ArticlePrestaciones } from "@moto125/domain-types";
import type { Box } from "../../../../shared/atoms/layout/Box/Box.js";
import type { Text } from "../../../../shared/atoms/typography/Text/Text.js";
import type { SectionHeader } from "../../../../shared/molecules/content/SectionHeader/SectionHeader.js";

/**
 * Props for {@link PrestacionesBlock}: moto125 bench-test metrics table/cards.
 */
export type PrestacionesBlockOwnProps = {
  prestaciones: ArticlePrestaciones | Record<string, string | undefined | null>;
};

export type PrestacionesBlockProps = PrestacionesBlockOwnProps;
