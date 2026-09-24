"use client";

import * as React from "react";
import NextLink from "next/link";
import { UiProvider } from "@moto125/ui";

/** Next.js Link adapter — cast avoids duplicate @types/react across workspaces. */
const AppLink = React.forwardRef(function AppLink(props: any, ref: any) {
  const { href, children, ...rest } = props;
  return (
    <NextLink ref={ref} href={href ?? "#"} {...rest}>
      {children}
    </NextLink>
  );
});

/** Wraps design-system components with Next.js Link. */
export function UiAppProvider({ children }: { children: React.ReactNode }) {
  return <UiProvider Link={AppLink as never}>{children}</UiProvider>;
}
