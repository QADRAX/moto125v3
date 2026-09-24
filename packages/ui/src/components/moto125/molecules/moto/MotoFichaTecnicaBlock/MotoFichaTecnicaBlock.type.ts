import type { MotoFichaTecnica } from "@moto125/domain-types";
import type { Sx } from "../../../../../utils/sx.js";
import type { Box } from "../../../../generic/atoms/layout/Box/Box.js";
import type { Heading } from "../../../../generic/atoms/typography/Heading/Heading.js";
import type { Text } from "../../../../generic/atoms/typography/Text/Text.js";
import type { SectionHeader } from "../../../../generic/molecules/content/SectionHeader/SectionHeader.js";
import type { CreateSlotsAndSlotProps } from "../../../../../types/slots.js";

type MotoFichaTecnicaBlockSlotMap = {
  root: typeof Box;
  header: typeof SectionHeader;
  emptyText: typeof Text;
  sectionTitle: typeof Heading;
  table: typeof Box;
};

export type MotoFichaTecnicaBlockOwnProps = {
  ficha?: MotoFichaTecnica | null;
  className?: string;
  sx?: Sx;
};

export type MotoFichaTecnicaBlockProps = MotoFichaTecnicaBlockOwnProps &
  CreateSlotsAndSlotProps<MotoFichaTecnicaBlockSlotMap>;
