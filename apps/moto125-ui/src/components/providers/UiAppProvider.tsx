"use client";

import * as React from "react";
import NextLink from "next/link";
import { useRouter } from "next/navigation";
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

/** Wraps design-system components with Next.js Link + soft router navigation. */
export function UiAppProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const navigate = React.useCallback(
    (href: string) => {
      router.push(href);
    },
    [router],
  );

  return (
    <UiProvider Link={AppLink as never} navigate={navigate}>
      {children}
    </UiProvider>
  );
}
