export type HiddenFieldOwnProps = {
  /** Form field name submitted with the parent form. */
  name: string;
  /** Field value; the atom renders nothing when empty. */
  value?: string | null;
};

export type HiddenFieldProps = HiddenFieldOwnProps;
