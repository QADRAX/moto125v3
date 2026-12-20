import type { Meta, StoryObj } from "@storybook/react";
import { compareMotos } from "@moto125/ui-fixtures/compareMotos";
import { NoopLink } from "@/__stories__/NoopLink";
import { CompareMotoCard } from "./CompareMotoCard";

const meta: Meta<typeof CompareMotoCard> = {
  title: "Moto125/Molecules/Compare/CompareMotoCard",
  component: CompareMotoCard,
  args: {
    moto: compareMotos[0]!,
    href: "#",
    labels: { tested: "Probada", noPrice: "Sin precio" },
    Link: NoopLink,
  },
};
export default meta;

export const Default: StoryObj<typeof CompareMotoCard> = {};
