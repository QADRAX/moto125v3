export type ActiveFilterToggleOwnProps = {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label?: string;
  className?: string;
  classes?: { root?: string; track?: string; thumb?: string; label?: string };
};

export type ActiveFilterToggleProps = ActiveFilterToggleOwnProps;
