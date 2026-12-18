export type SectionNavItem = {
  /** Id of the section element on the page. */
  id: string;
  label: string;
  count?: number;
};

/** Props for the in-page section links shown in a sticky dock. */
export type SectionNavOwnProps = {
  items: readonly SectionNavItem[];
  ariaLabel: string;
};

export type SectionNavProps = SectionNavOwnProps;
