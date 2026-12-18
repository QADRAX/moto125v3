import type { Meta, StoryObj } from "@storybook/react";
import { listArticles } from "@moto125/ui-fixtures/loaders";
import { SearchSuggestionOption } from "./SearchSuggestionOption";

const meta: Meta<typeof SearchSuggestionOption> = {
  title: "Moto125/Molecules/Search/SearchSuggestionOption",
  component: SearchSuggestionOption,
};
export default meta;

type Story = StoryObj<typeof SearchSuggestionOption>;

export const Default: Story = {
  args: {
    article: listArticles({ withCover: true, limit: 1 })[0]!,
    query: "moto",
    id: "option-0",
    active: true,
    onActivate: () => undefined,
    onSelect: () => undefined,
  },
};
