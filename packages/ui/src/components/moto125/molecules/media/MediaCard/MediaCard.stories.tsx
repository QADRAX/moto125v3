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
    "https://placehold.co/1200x800/e5e5e5/1a1a1a/png",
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
        "https://placehold.co/1200x800/e5e5e5/1a1a1a/png",
      imageAlt: "SYM",
      badgeLabel: "12 modelos",
    },
  },
};
