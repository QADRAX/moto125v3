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
      <Box sx={{ display: "flex", gap: "sm" }}>
        <Box sx={{ bg: "primary", p: "sm", width: "fit" }} title="primary" />
        <Box sx={{ bg: "success", p: "sm", width: "fit" }} title="success" />
        <Box sx={{ bg: "surface", border: "default", p: "sm", width: "fit" }} />
        <Box sx={{ bg: "code", p: "sm", width: "fit" }} />
      </Box>
      <Heading level={2}>Heading / Text / Button / Badge</Heading>
      <Text>Body text using theme tokens.</Text>
      <Text variant="muted">Muted text.</Text>
      <Box sx={{ display: "flex", gap: "sm", flexWrap: "wrap" }}>
        <Button variant="contained">Contained</Button>
        <Button variant="outlined">Outlined</Button>
        <Button variant="text">Text</Button>
        <Badge>Badge</Badge>
        <Badge variant="outlined">Outlined</Badge>
      </Box>
    </Stack>
  ),
};
