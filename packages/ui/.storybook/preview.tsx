import type { Preview } from "@storybook/react";
import React from "react";
import "../src/styles/theme.css";
import { UiProvider } from "../src/contexts/UiProvider/UiProvider";

const preview: Preview = {
  parameters: {
    layout: "fullscreen",
    controls: { matchers: { color: /(background|color)$/i } },
    backgrounds: {
      default: "moto125",
      values: [{ name: "moto125", value: "#fafafa" }],
    },
  },
  decorators: [
    (Story) =>
      React.createElement(
        "div",
        {
          className: "font-body antialiased bg-[var(--color-bg)] text-[var(--color-text)] min-h-screen",
        },
        React.createElement(UiProvider, null, React.createElement(Story)),
      ),
  ],
};

export default preview;
