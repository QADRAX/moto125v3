import type { Meta, StoryObj } from "@storybook/react";
import { List } from "../../../../generic/atoms/layout/List/List";
import { MotoMediaListItem } from "./MotoMediaListItem";
import { listMotos } from "@moto125/ui-fixtures/loaders";

const motos = listMotos({ limit: 6, activeOnly: false });

const meta: Meta<typeof MotoMediaListItem> = {
  title: "Moto125/Molecules/Media/MotoMediaListItem",
  component: MotoMediaListItem,
  parameters: { layout: "padded" },
};
export default meta;

type Story = StoryObj<typeof MotoMediaListItem>;

export const Single: Story = {
  render: () => {
    const moto = motos[0];
    if (!moto) return <p>Sin motos en el mirror</p>;
    return <MotoMediaListItem moto={moto} />;
  },
};

export const InList: Story = {
  render: () => (
    <List gap="sm">
      {motos.map((moto) => (
        <MotoMediaListItem key={moto.documentId} moto={moto} />
      ))}
    </List>
  ),
};
