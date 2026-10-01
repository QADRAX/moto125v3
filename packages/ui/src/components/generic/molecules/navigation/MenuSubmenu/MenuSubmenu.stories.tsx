import type { Meta, StoryObj } from "@storybook/react-vite";
import { Menu } from "../Menu/Menu";
import { MenuSubmenu } from "./MenuSubmenu";

const meta: Meta<typeof MenuSubmenu> = {
  title: "Generic/Molecules/Navigation/MenuSubmenu",
  component: MenuSubmenu,
};
export default meta;

type Story = StoryObj<typeof MenuSubmenu>;

export const NestedSearchable: Story = {
  render: () => (
    <div style={{ display: "flex", justifyContent: "flex-end", padding: 48 }}>
      <Menu
        aria-label="Filters"
        triggerLabel="Filters"
        align="right"
        closeOnSelect={false}
      >
        <MenuSubmenu
          label="Brand"
          searchable
          multiple
          options={[
            { value: "a", label: "Aprilia" },
            { value: "h", label: "Honda" },
            { value: "y", label: "Yamaha" },
          ]}
          value={["a"]}
          onChange={() => undefined}
        />
      </Menu>
    </div>
  ),
};
