import type { Meta, StoryObj } from "@storybook/react";
import { useState } from "react";
import { MobileDrawer } from "./MobileDrawer";
import { Button } from "../../../../generic/atoms/actions/Button/Button";
import { SITE } from "../../../../stories/_helpers/site";

const meta: Meta<typeof MobileDrawer> = {
  title: "Moto125/Molecules/Chrome/MobileDrawer",
  component: MobileDrawer,
  parameters: {
    layout: "fullscreen",
    viewport: { defaultViewport: "mobile1" },
  },
};
export default meta;

type Story = StoryObj<typeof MobileDrawer>;

export const Open: Story = {
  render: () => {
    const [open, setOpen] = useState(true);
    return (
      <div className="p-4">
        <Button type="button" onClick={() => setOpen(true)}>
          Abrir menú
        </Button>
        <MobileDrawer
          open={open}
          onClose={() => setOpen(false)}
          siteName={SITE.name}
          logoUrl={SITE.logoUrl}
          items={[...SITE.navItems]}
        />
      </div>
    );
  },
};
