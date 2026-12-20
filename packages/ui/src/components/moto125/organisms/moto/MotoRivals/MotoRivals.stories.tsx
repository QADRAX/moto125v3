import type { Meta, StoryObj } from "@storybook/react";
import { compareMotos } from "@moto125/ui-fixtures/compareMotos";
import { MotoRivals } from "./MotoRivals";

const meta: Meta<typeof MotoRivals> = {
  title: "Moto125/Organisms/Moto/MotoRivals",
  component: MotoRivals,
  args: { motoId: compareMotos[0]!.id, rivals: compareMotos.slice(1) },
};
export default meta;

export const Default: StoryObj<typeof MotoRivals> = {};
