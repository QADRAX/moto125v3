import type { Meta, StoryObj } from "@storybook/react";
import type { ReactNode } from "react";
import { SiteChrome } from "./SiteChrome";
import { SITE } from "../../../../stories/_helpers/site";
import { Container } from "../../../../generic/atoms/layout/Container/Container";
import { Text } from "../../../../generic/atoms/typography/Text/Text";
import { Heading } from "../../../../generic/atoms/typography/Heading/Heading";

const meta: Meta<typeof SiteChrome> = {
  title: "Moto125/Organisms/Chrome/SiteChrome",
  component: SiteChrome,
  parameters: { layout: "fullscreen" },
};
export default meta;

type Story = StoryObj<typeof SiteChrome>;

function LongPage({ children }: { children?: ReactNode }) {
  return (
    <>
      {children}
      <Container>
        <Heading level={1} className="text-2xl uppercase mb-4">
          Header sticky
        </Heading>
        <Text className="mb-4">
          Un solo header fijo al hacer scroll. Sin segundo header ni
          IntersectionObserver. En móvil, el menú hamburguesa abre el drawer.
        </Text>
        {Array.from({ length: 24 }).map((_, i) => (
          <Text key={i} className="mb-6">
            Bloque de contenido #{i + 1}. Motos 125, scooters y carnet B.
          </Text>
        ))}
      </Container>
    </>
  );
}

export const LogoOnly: Story = {
  name: "Logo only (sticky)",
  args: {
    siteName: SITE.name,
    logoUrl: SITE.logoUrl,
    logoAlt: SITE.name,
    navItems: [...SITE.navItems],
  },
  render: (args) => (
    <LongPage>
      <SiteChrome {...args} />
    </LongPage>
  ),
};
