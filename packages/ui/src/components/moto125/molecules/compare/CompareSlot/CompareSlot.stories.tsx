import type { Meta, StoryObj } from "@storybook/react";
import { compareMotos } from "@moto125/ui-fixtures/compareMotos";
import { NoopLink } from "@/__stories__/NoopLink";
import { esMessages } from "@/messages/es";
import { CompareSlot } from "./CompareSlot";

const meta: Meta<typeof CompareSlot> = {
  title: "Moto125/Molecules/Compare/CompareSlot",
  component: CompareSlot,
  args: {
    moto: compareMotos[0]!,
    wins: ["price", "speed"],
    removeHref: "#",
    labels: esMessages.compare,
    Link: NoopLink,
  },
};
export default meta;

export const Default: StoryObj<typeof CompareSlot> = {};
export const PriceUnknown: StoryObj<typeof CompareSlot> = {
  args: { moto: compareMotos[3]!, wins: [] },
};
