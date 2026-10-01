import type { SearchDialogLabels } from "../../../../generic/molecules/feedback/SearchDialog/SearchDialog.type.js";

/**
 * Props for {@link HeaderSearch}: header search icon that opens a dialog field.
 */
export type HeaderSearchLabels = SearchDialogLabels & {
  open: string;
};

export type HeaderSearchOwnProps = {
  onSearch?: (query: string) => void;
  labels: HeaderSearchLabels;
};

export type HeaderSearchProps = HeaderSearchOwnProps;
