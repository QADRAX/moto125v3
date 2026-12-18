import type { Meta, StoryObj } from "@storybook/react";
import { CatalogCard } from "./CatalogCard";

const meta: Meta<typeof CatalogCard> = {
  title: "Moto125/Molecules/Catalog/CatalogCard",
  component: CatalogCard,
  args: {
    href: "#",
    ariaLabel: "Honda CB125R — 2021 — 4.999 €",
    title: "Honda CB125R",
    titleSuffix: "2021",
    imageUrl: "https://picsum.photos/id/1071/640/360",
    imageFit: "cover",
    badge: "4.999 €",
  },
  decorators: [
    (Story) => (
      <div style={{ maxWidth: 320 }}>
        <Story />
      </div>
    ),
  ],
};
export default meta;

type Story = StoryObj<typeof CatalogCard>;

export const Moto: Story = {};

export const BrandLogo: Story = {
  args: {
    title: "Honda",
    ariaLabel: "Honda",
    titleSuffix: undefined,
    titleLevel: 3,
    imageFit: "logo",
    badge: "Japón",
    cornerBadge: "12 modelos",
  },
};

export const Taxonomy: Story = {
  args: {
    title: "Naked",
    ariaLabel: "Naked — 14 modelos",
    titleSuffix: undefined,
    imageFit: "icon",
    badge: "14 modelos",
  },
};

export const WithoutImage: Story = { args: { imageUrl: undefined } };
