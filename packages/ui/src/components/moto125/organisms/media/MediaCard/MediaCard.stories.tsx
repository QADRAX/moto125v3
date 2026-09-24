import type { Meta, StoryObj } from "@storybook/react";
import { MediaCard } from "./MediaCard";

const meta: Meta<typeof MediaCard> = {
  title: "Moto125/Organisms/Media/MediaCard",
  component: MediaCard,
};
export default meta;

type Story = StoryObj<typeof MediaCard>;

export const Article: Story = {
  args: {
    item: {
      href: "/scooter-polivalente-compacto-zontes-125v",
      title: "Novedad - Zontes 125V",
      imageUrl:
        "https://moto125storage.blob.core.windows.net/strapi/assets/f024_65a1d1c947.jpg",
      imageAlt: "Zontes 125V",
      meta: "21 sept 2026",
    },
  },
};

export const BrandLogo: Story = {
  args: {
    layout: "logo",
    item: {
      href: "/marcas/sym",
      title: "SYM",
      imageUrl:
        "https://moto125storage.blob.core.windows.net/strapi/assets/share_4939a57122.jpg",
      imageAlt: "SYM",
      meta: "Marca taiwanesa de scooters y motos ligeras.",
    },
  },
};
