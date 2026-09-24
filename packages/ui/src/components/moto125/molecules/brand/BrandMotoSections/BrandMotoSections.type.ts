import type { Moto, MotoType } from "@moto125/domain-types";
import type { Box } from "../../../../generic/atoms/layout/Box/Box.js";
import type { SectionHeader } from "../../../../generic/molecules/content/SectionHeader/SectionHeader.js";
import type { ActiveFilterToggle } from "../../../../generic/molecules/forms/ActiveFilterToggle/ActiveFilterToggle.js";
import type { SectionTypeHeader } from "../SectionTypeHeader/SectionTypeHeader.js";
import type { MotoMediaCard } from "../../media/MotoMediaCard/MotoMediaCard.js";

export type BrandMotoSectionsOwnProps = {
  motos?: Moto[] | null;
  motoTypes?: MotoType[] | null;
  title?: string;
  defaultActiveOnly?: boolean;
};

export type BrandMotoSectionsProps = BrandMotoSectionsOwnProps;
