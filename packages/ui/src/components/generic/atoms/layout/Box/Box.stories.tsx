import type { Meta, StoryObj } from "@storybook/react";
import { Box } from "./Box";
import { Text } from "../../typography/Text/Text";
import { Heading } from "../../typography/Heading/Heading";
import { Button } from "../../actions/Button/Button";
import { Badge } from "../../feedback/Badge/Badge";
import { Stack } from "../Stack/Stack";

const meta: Meta = {
  title: "Generic/Atoms/Layout/Box",
};
export default meta;

export const TokensAndAtoms: StoryObj = {
  render: () => (
    <Stack gap="lg">
      <Heading level={1}>Design tokens</Heading>
      <Box className="flex gap-3">
        <Box className="w-16 h-16 bg-[var(--color-primary)]" title="primary" />
        <Box className="w-16 h-16 bg-[var(--color-primary-dark)]" title="primary-dark" />
        <Box className="w-16 h-16 bg-[var(--color-surface)] border border-[var(--color-border)]" />
        <Box className="w-16 h-16 bg-[var(--color-heading)]" />
      </Box>
      <Heading level={2}>Heading / Text / Button / Badge</Heading>
      <Text>Body text using theme tokens.</Text>
      <Text variant="muted">Muted text.</Text>
      <Box className="flex gap-2 flex-wrap">
        <Button variant="contained">Contained</Button>
        <Button variant="outlined">Outlined</Button>
        <Button variant="text">Text</Button>
        <Badge>Badge</Badge>
        <Badge variant="outlined">Outlined</Badge>
      </Box>
    </Stack>
  ),
};
