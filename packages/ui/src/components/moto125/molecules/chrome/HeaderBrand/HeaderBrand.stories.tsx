import type { Meta, StoryObj } from "@storybook/react";
import { HeaderBrand } from "./HeaderBrand";
import { SITE } from "../../../../stories/_helpers/site";

const meta: Meta<typeof HeaderBrand> = {
  title: "Moto125/Molecules/Chrome/HeaderBrand",
  component: HeaderBrand,
};
export default meta;

type Story = StoryObj<typeof HeaderBrand>;

export const WithLogo: Story = {
  args: {
    siteName: SITE.name,
    logoUrl: SITE.logoUrl,
    size: "bar",
  },
  decorators: [
    (Story) => (
      <div className="p-6 bg-white h-12 flex items-center border-b-[3px] border-[var(--color-primary)]">
        <Story />
      </div>
    ),
  ],
};

export const TextOnly: Story = {
  args: {
    siteName: SITE.name,
    logoUrl: null,
    size: "bar",
  },
};
