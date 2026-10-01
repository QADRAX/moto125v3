import type { Meta, StoryObj } from "@storybook/react";
import { useState } from "react";
import { MobileDrawer } from "./MobileDrawer";
import { Button } from "../../../../generic/atoms/actions/Button/Button";
import { SITE, SITE_SHELL_LABELS } from "@/__stories__/site";

const meta: Meta<typeof MobileDrawer> = {
  title: "Moto125/Molecules/Site/MobileDrawer",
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
          labels={SITE_SHELL_LABELS.drawerLabels}
        />
      </div>
    );
  },
};
