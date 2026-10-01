import type { Meta, StoryObj } from "@storybook/react";
import { HeaderWatcher } from "./HeaderWatcher";
import { Box } from "../../../../generic/atoms/layout/Box/Box";
import { Text } from "../../../../generic/atoms/typography/Text/Text";

const meta: Meta<typeof HeaderWatcher> = {
  title: "Moto125/Molecules/Chrome/HeaderWatcher",
  component: HeaderWatcher,
  parameters: { layout: "fullscreen" },
};
export default meta;

type Story = StoryObj<typeof HeaderWatcher>;

export const WithTargetHeader: Story = {
  render: () => (
    <>
      <HeaderWatcher targetId="main-header" />
      <Box
        id="main-header"
        sx={{
          bg: "surface",
          border: "bDefault",
          p: "md",
          position: "sticky",
          top: 0,
        }}
      >
        <Text sx={{ m: "none", fontWeight: "semibold" }}>
          #main-header — al salir del viewport se activa
          body.show-compact-header
        </Text>
      </Box>
      {Array.from({ length: 30 }).map((_, i) => (
        <Text key={i} className="mb-6 px-4">
          Contenido de scroll #{i + 1}
        </Text>
      ))}
    </>
  ),
};
