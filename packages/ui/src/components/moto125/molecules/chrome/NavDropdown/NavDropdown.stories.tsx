import type { Meta, StoryObj } from "@storybook/react";
import { NavDropdown } from "./NavDropdown";
import { SITE } from "../../../../stories/_helpers/site";

const meta: Meta<typeof NavDropdown> = {
  title: "Moto125/Molecules/Chrome/NavDropdown",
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
  },
  decorators: [
    (Story) => (
      <ul className="p-6 font-heading font-bold text-lg list-none m-0">
        <Story />
      </ul>
    ),
  ],
};
