export type FilterSearchChip = {
  key: string;
  label: string;
  iconUrl?: string;
  /** Powertrain value for SVG icon. */
  powertrainValue?: string;
  onRemove?: () => void;
};

export type FilterSearchFieldProps = {
  value: string;
  onChange: (value: string) => void;
  onSubmit?: (value: string) => void;
  chips?: FilterSearchChip[];
  placeholder?: string;
  ariaLabel?: string;
  onClearAll?: () => void;
  clearAllLabel?: string;
};
