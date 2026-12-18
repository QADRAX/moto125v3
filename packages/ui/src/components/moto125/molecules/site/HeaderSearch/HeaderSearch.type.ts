/** Props for {@link HeaderSearch}: icon button that opens the search dialog. */
export type HeaderSearchLabels = {
  open: string;
};

export type HeaderSearchOwnProps = {
  labels: HeaderSearchLabels;
  /** Whether the search dialog is open. */
  open?: boolean;
  onOpen?: () => void;
};

export type HeaderSearchProps = HeaderSearchOwnProps;
