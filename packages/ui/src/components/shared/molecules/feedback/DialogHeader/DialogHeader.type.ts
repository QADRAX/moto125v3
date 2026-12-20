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
  /** Secondary action before the close button, from `sm`. */
  action?: React.ReactNode;
  /** Pass it to the dialog as `initialFocusRef` to start on the close button. */
  closeRef?: React.RefObject<HTMLButtonElement | null>;
  onClose: () => void;
  closeLabel: string;
};

export type DialogHeaderProps = DialogHeaderOwnProps;
