import type { Meta, StoryObj } from "@storybook/react";

import { HomeBrands } from "./HomeBrands";

const meta: Meta<typeof HomeBrands> = {
  title: "Moto125/Organisms/Home/HomeBrands",
  component: HomeBrands,
  args: {
    brands: [
      { brand: "Sérac", slug: "serac", count: 4 },
      { brand: "Ampère", slug: "ampere", count: 1 },
    ],
  },
};
export default meta;

export const Default: StoryObj<typeof HomeBrands> = {};
