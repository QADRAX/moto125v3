import type * as React from "react";

export type FormOwnProps = {
  children: React.ReactNode;
  className?: string;
  action?: string;
  method?: "get" | "post" | "dialog";
  onSubmit?: React.FormEventHandler<HTMLFormElement>;
  role?: React.AriaRole;
};

export type FormProps = FormOwnProps;
