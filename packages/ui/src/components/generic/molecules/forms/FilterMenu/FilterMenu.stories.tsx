import type { Meta, StoryObj } from "@storybook/react-vite";
import { FilterMenu } from "./FilterMenu";
import { MenuSubmenu } from "../../navigation/MenuSubmenu/MenuSubmenu";
import { MenuOption } from "../../../atoms/navigation/MenuOption/MenuOption";

const meta: Meta<typeof FilterMenu> = {
  title: "Generic/Molecules/Forms/FilterMenu",
  component: FilterMenu,
};
export default meta;

type Story = StoryObj<typeof FilterMenu>;

export const WithSubmenus: Story = {
  render: () => (
    <div style={{ display: "flex", justifyContent: "flex-end", padding: 48 }}>
      <FilterMenu label="Filters" badge={2} exclusiveId={null}>
        <MenuSubmenu
          label="Brand"
          searchable
          multiple
          options={[
            { value: "a", label: "Aprilia" },
            { value: "h", label: "Honda" },
            { value: "y", label: "Yamaha" },
          ]}
          value={["h"]}
          onChange={() => undefined}
        />
        <MenuSubmenu
          label="Type"
          multiple
          options={[
            { value: "scooter", label: "Scooter" },
            { value: "naked", label: "Naked" },
          ]}
          value={[]}
          onChange={() => undefined}
        />
        <MenuOption>Clear filters</MenuOption>
      </FilterMenu>
    </div>
  ),
};
