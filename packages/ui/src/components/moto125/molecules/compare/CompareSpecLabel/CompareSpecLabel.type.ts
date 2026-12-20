import type * as React from "react";
import type { SpecIconName } from "../../../../shared/atoms/icons/specIcon.constants.js";

export type CompareSpecLabelOwnProps = {
  icon: SpecIconName;
  children: React.ReactNode;
};

export type CompareSpecLabelProps = CompareSpecLabelOwnProps;
