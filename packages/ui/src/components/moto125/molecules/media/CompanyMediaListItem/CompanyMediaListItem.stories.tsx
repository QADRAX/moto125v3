import type { Meta, StoryObj } from "@storybook/react";
import { List } from "../../../../generic/atoms/layout/List/List";
import { CompanyMediaListItem } from "./CompanyMediaListItem";
import { listCompanies } from "@moto125/ui-fixtures/loaders";

const companies = listCompanies({ limit: 6 });

const meta: Meta<typeof CompanyMediaListItem> = {
  title: "Moto125/Molecules/Media/CompanyMediaListItem",
  component: CompanyMediaListItem,
  parameters: { layout: "padded" },
};
export default meta;

type Story = StoryObj<typeof CompanyMediaListItem>;

export const Single: Story = {
  render: () => {
    const company = companies[0];
    if (!company) return <p>Sin marcas en el mirror</p>;
    return (
      <CompanyMediaListItem company={company} badgeLabel="12 modelos" />
    );
  },
};

export const InList: Story = {
  render: () => (
    <List gap="sm">
      {companies.map((company) => (
        <CompanyMediaListItem
          key={company.documentId}
          company={company}
          badgeLabel="Modelos"
        />
      ))}
    </List>
  ),
};
