import type { MotoFichaTecnica } from "@moto125/domain-types";
import type { Box } from "../../../../generic/atoms/layout/Box/Box.js";
import type { Heading } from "../../../../generic/atoms/typography/Heading/Heading.js";
import type { Text } from "../../../../generic/atoms/typography/Text/Text.js";
import type { SectionHeader } from "../../../../generic/molecules/content/SectionHeader/SectionHeader.js";

export type MotoFichaTecnicaBlockOwnProps = {
  ficha?: MotoFichaTecnica | null;
};

export type MotoFichaTecnicaBlockProps = MotoFichaTecnicaBlockOwnProps;
