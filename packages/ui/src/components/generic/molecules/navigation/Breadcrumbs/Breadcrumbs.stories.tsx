import type { Meta, StoryObj } from "@storybook/react";
import { Breadcrumbs } from "./Breadcrumbs";

const meta: Meta<typeof Breadcrumbs> = {
  title: "Generic/Molecules/Navigation/Breadcrumbs",
  component: Breadcrumbs,
};
export default meta;

type Story = StoryObj<typeof Breadcrumbs>;

export const Default: Story = {
  args: {
    items: [
      { label: "Marcas", href: "/marcas" },
      { label: "SYM" },
    ],
  },
  decorators: [
    (Story) => (
      <div className="p-6">
        <Story />
      </div>
    ),
  ],
};

export const LongTrailInNarrowStrip: Story = {
  name: "Long trail (narrow / mobile)",
  args: {
    items: [
      { label: "Scooter", href: "/motos/scooter" },
      { label: "Aventura", href: "/motos/scooter/aventura" },
      { label: "SYM", href: "/marcas/sym" },
      { label: "SYM ADX 125" },
    ],
  },
  decorators: [
    (Story) => (
      <div className="mx-auto flex h-14 max-w-[22rem] items-center border border-[var(--color-border)] px-4">
        <div className="min-w-0 flex-1 overflow-hidden">
          <Story />
        </div>
        <div className="ml-2 shrink-0 text-xs opacity-50">⋮</div>
      </div>
    ),
  ],
};
