import type * as React from "react";

/**
 * One labeled group for {@link GroupedList} / {@link GroupedGrid}.
 * `children` are already-rendered items (rows or cards).
 */
export type GroupedSection = {
  id: string;
  label: string;
  count?: number;
  href?: string;
  action?: React.ReactNode;
  children: React.ReactNode;
};
