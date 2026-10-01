import type { Meta, StoryObj } from "@storybook/react";
import type { ReactNode } from "react";
import { SiteHeader } from "./SiteHeader";
import { SITE, SITE_SHELL_LABELS } from "@/__stories__/site";
import { Container } from "../../../../generic/atoms/layout/Container/Container";
import { Text } from "../../../../generic/atoms/typography/Text/Text";
import { Heading } from "../../../../generic/atoms/typography/Heading/Heading";
import { Stack } from "../../../../generic/atoms/layout/Stack/Stack";

const meta: Meta<typeof SiteHeader> = {
  title: "Moto125/Molecules/Site/SiteHeader",
  component: SiteHeader,
  parameters: { layout: "fullscreen" },
};
export default meta;

type Story = StoryObj<typeof SiteHeader>;

function LongPage({ children }: { children?: ReactNode }) {
  return (
    <>
      {children}
      <Container>
        <Stack gap="md">
          <Heading level={1} sx={{ textTransform: "uppercase" }}>
            Header sticky
          </Heading>
          <Text>
            Un solo header fijo al hacer scroll. En móvil, el menú hamburguesa
            abre el drawer.
          </Text>
          {Array.from({ length: 24 }).map((_, i) => (
            <Text key={i}>
              Bloque de contenido #{i + 1}. Motos 125, scooters y carnet B.
            </Text>
          ))}
        </Stack>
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
    searchLabels: SITE_SHELL_LABELS.searchLabels,
    navLabels: SITE_SHELL_LABELS.navLabels,
    mobileLabels: SITE_SHELL_LABELS.mobileLabels,
  },
  render: (args) => (
    <LongPage>
      <SiteHeader {...args} />
    </LongPage>
  ),
};
