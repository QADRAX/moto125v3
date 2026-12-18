import type * as React from "react";

/**
 * Props for the title row of a dialog. Wire `titleId` / `descriptionId` to the
 * dialog's `aria-labelledby` / `aria-describedby`.
 */
export type DialogHeaderOwnProps = {
  title: React.ReactNode;
  titleId: string;
  description?: React.ReactNode;
  descriptionId?: string;
  /** Optional mark above the title (e.g. brand logo). */
  leading?: React.ReactNode;
  onClose: () => void;
  closeLabel: string;
};

export type DialogHeaderProps = DialogHeaderOwnProps;
