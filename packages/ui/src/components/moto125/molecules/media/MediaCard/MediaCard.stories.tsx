import type { Meta, StoryObj } from "@storybook/react";
import { MediaCard } from "./MediaCard";

const meta: Meta<typeof MediaCard> = {
  title: "Moto125/Molecules/Media/MediaCard",
  component: MediaCard,
};
export default meta;

type Story = StoryObj<typeof MediaCard>;

const articleItem = {
  href: "/scooter-polivalente-compacto-zontes-125v",
  title: "Novedad - Zontes 125V",
  imageUrl:
    "https://moto125storage.blob.core.windows.net/strapi/assets/f024_65a1d1c947.jpg",
  imageAlt: "Zontes 125V",
  meta: "21 sept 2026",
  badgeLabel: "NOVEDADES",
};

export const Editorial: Story = {
  args: {
    appearance: "editorial",
    item: articleItem,
  },
};

export const Featured: Story = {
  args: {
    appearance: "featured",
    size: "hero",
    item: articleItem,
  },
};

export const Catalog: Story = {
  args: {
    appearance: "catalog",
    item: {
      href: "/marcas/sym",
      title: "SYM",
      imageUrl:
        "https://moto125storage.blob.core.windows.net/strapi/assets/share_4939a57122.jpg",
      imageAlt: "SYM",
      badgeLabel: "12 modelos",
    },
  },
};
