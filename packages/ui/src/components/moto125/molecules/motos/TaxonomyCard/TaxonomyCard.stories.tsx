import type { Meta, StoryObj } from "@storybook/react";
import { esMessages } from "../../../../../messages/es";
import { TaxonomyCard } from "./TaxonomyCard";

const meta: Meta<typeof TaxonomyCard> = {
  title: "Moto125/Molecules/Motos/TaxonomyCard",
  component: TaxonomyCard,
  args: {
    labels: esMessages.motos,
    name: "Scooter",
    href: "/motos/scooter",
    count: 24,
    variant: "class",
  },
};
export default meta;

export const Default: StoryObj<typeof TaxonomyCard> = {};
