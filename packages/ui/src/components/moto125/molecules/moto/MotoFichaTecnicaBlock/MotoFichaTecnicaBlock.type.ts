import type { MotoFichaTecnica } from "@moto125/domain-types";
import type { Box } from "../../../../shared/atoms/layout/Box/Box.js";
import type { Heading } from "../../../../shared/atoms/typography/Heading/Heading.js";
import type { Text } from "../../../../shared/atoms/typography/Text/Text.js";
import type { SectionHeader } from "../../../../shared/molecules/content/SectionHeader/SectionHeader.js";

export type MotoFichaTecnicaBlockOwnProps = {
  ficha?: MotoFichaTecnica | null;
};

export type MotoFichaTecnicaBlockProps = MotoFichaTecnicaBlockOwnProps;
