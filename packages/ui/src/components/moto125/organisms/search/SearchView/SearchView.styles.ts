import { Box } from "../../../../generic/atoms/layout/Box/Box.js";
import { Container } from "../../../../generic/atoms/layout/Container/Container.js";
import { Heading } from "../../../../generic/atoms/typography/Heading/Heading.js";
import { Text } from "../../../../generic/atoms/typography/Text/Text.js";
import { TextField } from "../../../../generic/atoms/forms/TextField/TextField.js";
import { Button } from "../../../../generic/atoms/actions/Button/Button.js";
import { Pagination } from "../../../../generic/molecules/navigation/Pagination/Pagination.js";
import { SearchResultRow } from "../../../molecules/search/SearchResultRow/SearchResultRow.js";
import type { SlotPropsOf } from "../../../../../types/slots.js";
import type { SlotStyleConfig } from "../../../../../types/useSlots.js";

export const searchViewSlotComponents = {
  root: Container,
  title: Heading,
  form: Box,
  searchField: TextField,
  submit: Button,
  summary: Text,
  resultsList: Box,
  resultRow: SearchResultRow,
  pagination: Pagination,
} as const;

export type SearchViewSlotMap = typeof searchViewSlotComponents;

export const searchViewSlotPropsDefaults = {
  title: {
    level: 1,
    sx: {
      mb: "md",
      fontSize: "2xl",
      font: "heading",
      fontWeight: "bold",
      textTransform: "uppercase",
    },
  },
  form: {
    component: "form" as const,
    method: "get",
    role: "search",
    sx: { mb: "lg", display: "flex", gap: "sm" },
  },
  searchField: {
    type: "search" as const,
    name: "q",
    sx: {
      width: "full",
      rounded: "md",
      border: "default",
      px: "sm",
      py: "sm",
    },
  },
  submit: { type: "submit" as const, variant: "outlined" as const },
} satisfies SlotPropsOf<SearchViewSlotMap>;

export const searchViewStyles = {
  slots: searchViewSlotComponents,
  slotProps: searchViewSlotPropsDefaults,
} as const satisfies SlotStyleConfig<SearchViewSlotMap>;
