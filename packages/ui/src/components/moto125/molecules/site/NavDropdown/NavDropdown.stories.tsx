import type { Meta, StoryObj } from "@storybook/react";
import { NavDropdown } from "./NavDropdown";
import { SITE, SITE_SHELL_LABELS } from "@/__stories__/site";

const meta: Meta<typeof NavDropdown> = {
  title: "Moto125/Molecules/Site/NavDropdown",
  component: NavDropdown,
};
export default meta;

type Story = StoryObj<typeof NavDropdown>;

const articulos = SITE.navItems.find((i) => i.key === "articulos");
const articleLinks =
  articulos && "children" in articulos && articulos.children
    ? [...articulos.children]
    : [];

export const Default: Story = {
  args: {
    label: "Artículos",
    items: articleLinks,
    labels: SITE_SHELL_LABELS.navLabels,
  },
  decorators: [
    (Story) => (
      <ul className="p-6 font-heading font-bold text-lg list-none m-0">
        <Story />
      </ul>
    ),
  ],
};
