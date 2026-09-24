import type { Meta, StoryObj } from "@storybook/react";
import { CompactHeader } from "./CompactHeader";
import { SITE } from "../../../../stories/_helpers/site";

/**
 * Legacy dual-header piece. Prefer SiteChrome sticky header.
 * Kept for experiments / parity notes — not used by SiteChrome.
 */
const meta: Meta<typeof CompactHeader> = {
  title: "moto125/Organisms/CompactHeader (legacy)",
  component: CompactHeader,
  parameters: { layout: "fullscreen" },
};
export default meta;

type Story = StoryObj<typeof CompactHeader>;

export const ForcedVisible: Story = {
  decorators: [
    (Story) => {
      if (typeof document !== "undefined") {
        document.body.classList.add("show-compact-header");
      }
      return (
        <div className="min-h-[30vh]">
          <Story />
          <p className="p-6 text-sm text-[var(--color-muted)]">
            Legacy. SiteChrome ya no usa este patrón.
          </p>
        </div>
      );
    },
  ],
  args: {
    siteName: SITE.name,
    logoUrl: SITE.logoUrl,
    navItems: [...SITE.navItems],
    onOpenMenu: () => undefined,
  },
};
