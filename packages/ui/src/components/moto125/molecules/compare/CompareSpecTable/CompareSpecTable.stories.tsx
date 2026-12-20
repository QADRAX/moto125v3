import type { Meta, StoryObj } from "@storybook/react";
import { compareMotos } from "@moto125/ui-fixtures/compareMotos";
import { NoopLink } from "@/__stories__/NoopLink";
import { esMessages } from "@/messages/es";
import { CompareSpecTable } from "./CompareSpecTable";

const meta: Meta<typeof CompareSpecTable> = {
  title: "Moto125/Molecules/Compare/CompareSpecTable",
  component: CompareSpecTable,
  args: {
    motos: compareMotos.slice(0, 3),
    labels: esMessages.compare.specs,
    noPriceLabel: esMessages.compare.noPrice,
    Link: NoopLink,
  },
};
export default meta;

export const Default: StoryObj<typeof CompareSpecTable> = {};
