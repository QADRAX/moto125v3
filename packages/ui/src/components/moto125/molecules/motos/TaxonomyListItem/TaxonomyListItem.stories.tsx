import type { Meta, StoryObj } from "@storybook/react";
import { esMessages } from "../../../../../messages/es";
import { List } from "../../../../shared/atoms/layout/List/List";
import { TaxonomyListItem } from "./TaxonomyListItem";
import { listMotoClasses, listMotoTypes } from "@moto125/ui-fixtures/loaders";
import { mediaUrl } from "../../../../../utils/mediaUrl";
import { slugify } from "../../../../../utils/slugify";

const classes = listMotoClasses().slice(0, 4);
const types = listMotoTypes().slice(0, 4);

const meta: Meta<typeof TaxonomyListItem> = {
  title: "Moto125/Molecules/Motos/TaxonomyListItem",
  component: TaxonomyListItem,
  parameters: { layout: "padded" },
};
export default meta;

type Story = StoryObj<typeof TaxonomyListItem>;

export const ClassRow: Story = {
  render: () => {
    const clazz = classes[0];
    if (!clazz) return <p>Sin clases en el mirror</p>;
    return (
      <TaxonomyListItem
        labels={esMessages.motos}
        variant="class"
        name={clazz.name}
        href={`/motos/${slugify(clazz.name)}`}
        imageUrl={mediaUrl(clazz.image?.url)}
        count={8}
      />
    );
  },
};

export const ClassesInList: Story = {
  render: () => (
    <List gap="sm">
      {classes.map((clazz) => (
        <TaxonomyListItem
          labels={esMessages.motos}
          key={clazz.documentId}
          variant="class"
          name={clazz.name}
          href={`/motos/${slugify(clazz.name)}`}
          imageUrl={mediaUrl(clazz.image?.url)}
          count={4}
        />
      ))}
    </List>
  ),
};

export const TypesInList: Story = {
  render: () => (
    <List gap="sm">
      {types.map((type) => {
        const label = type.fullName ?? type.name ?? "Tipo";
        return (
          <TaxonomyListItem
            labels={esMessages.motos}
            key={type.documentId}
            variant="type"
            name={label}
            href={`/motos/demo/${slugify(type.name ?? label)}`}
            imageUrl={mediaUrl(type.image?.url)}
            count={6}
          />
        );
      })}
    </List>
  ),
};
