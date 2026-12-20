import type { Meta, StoryObj } from "@storybook/react";
import { compareMotos } from "@moto125/ui-fixtures/compareMotos";
import { compareTypes } from "@/utils/compare/catalog";
import { ComparePicker } from "./ComparePicker";

const meta: Meta<typeof ComparePicker> = {
  title: "Moto125/Organisms/Compare/ComparePicker",
  component: ComparePicker,
  args: {
    selected: [],
    loadMotos: () => Promise.resolve(compareMotos),
    onClose: () => {},
  },
};
export default meta;

export const Default: StoryObj<typeof ComparePicker> = {};
export const Loading: StoryObj<typeof ComparePicker> = {
  args: {
    types: compareTypes(compareMotos),
    loadMotos: () => new Promise(() => {}),
  },
};
export const Failed: StoryObj<typeof ComparePicker> = {
  args: { loadMotos: () => Promise.reject(new Error("offline")) },
};
