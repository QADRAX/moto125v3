import type { Meta, StoryObj } from "@storybook/react";
import { SiteLayout } from "./SiteLayout";
import { SITE } from "../../../../stories/_helpers/site";
import { Container } from "../../../../generic/atoms/layout/Container/Container";
import { Heading } from "../../../../generic/atoms/typography/Heading/Heading";
import { Text } from "../../../../generic/atoms/typography/Text/Text";

const meta: Meta<typeof SiteLayout> = {
  title: "Moto125/Organisms/Chrome/SiteLayout",
  component: SiteLayout,
  parameters: { layout: "fullscreen" },
};
export default meta;

type Story = StoryObj<typeof SiteLayout>;

export const Base: Story = {
  name: "Layout base moto125",
  args: {
    siteName: SITE.name,
    logoUrl: SITE.logoUrl,
    logoAlt: SITE.name,
    navItems: [...SITE.navItems],
    siteDescription: SITE.description,
    footerNavLinks: [...SITE.footerNav],
    socialLinks: [...SITE.social],
    footerBottom: { version: "0.1.0" },
    stickyHeader: true,
  },
  render: (args) => (
    <SiteLayout {...args}>
      <Container>
        <Heading level={1} className="text-2xl uppercase">
          Layout base
        </Heading>
        <Text>
          Header sticky + main + footer. Todas las páginas de Storybook usan este
          organismo vía PageShell. Baja para comprobar que el header permanece
          visible.
        </Text>
        {Array.from({ length: 20 }).map((_, i) => (
          <Text key={i} className="mb-6">
            Contenido de demo #{i + 1}
          </Text>
        ))}
      </Container>
    </SiteLayout>
  ),
};
