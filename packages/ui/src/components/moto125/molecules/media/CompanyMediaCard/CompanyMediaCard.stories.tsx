import type { Meta, StoryObj } from "@storybook/react";
import { CompanyMediaCard } from "./CompanyMediaCard";
import { requireCompanyByName } from "@moto125/ui-fixtures/loaders";
import {
  companyNameControl,
  fixtureDefaults,
} from "../../../../../__stories__/fixtureControls";

type StoryArgs = { companyName: string };

const meta: Meta<StoryArgs> = {
  title: "Moto125/Molecules/Media/CompanyMediaCard",
  args: { companyName: fixtureDefaults.companyName },
  argTypes: { companyName: companyNameControl({ withImage: true }) },
};
export default meta;

type Story = StoryObj<StoryArgs>;

export const FromMirror: Story = {
  render: ({ companyName }) => (
    <div className="max-w-xs p-6">
      <CompanyMediaCard company={requireCompanyByName(companyName)} />
    </div>
  ),
};
