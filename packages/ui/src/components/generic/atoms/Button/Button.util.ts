import { cva } from "class-variance-authority";

export const buttonVariants = cva(
  "inline-flex items-center justify-center transition-colors focus-visible:outline-none disabled:opacity-50 disabled:pointer-events-none",
  {
    variants: {
      variant: {
        contained:
          "font-heading uppercase tracking-[var(--tracking-wide-1)] bg-[var(--color-primary)] text-white hover:bg-[var(--color-primary-dark)] focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]",
        outlined:
          "font-heading uppercase tracking-[var(--tracking-wide-1)] border border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-heading)] hover:border-[var(--color-primary)] focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]",
        text: "font-heading uppercase tracking-[var(--tracking-wide-1)] bg-transparent text-[var(--color-heading)] hover:text-[var(--color-primary)] focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]",
        /** Transparent chrome control in the header nav. */
        navChrome:
          "px-3 py-1.5 hover:bg-black/5 transition flex items-center gap-1 leading-none focus:outline-none focus-visible:ring-2 focus-visible:ring-black/20 bg-transparent border-0 cursor-pointer font-inherit text-inherit uppercase",
        /** Search trigger in header (icon + sr-only). */
        navSearch:
          "px-3 py-1.5 hover:bg-black/5 transition inline-flex items-center gap-2 leading-none bg-transparent border-0 cursor-pointer",
        /** Dialog secondary actions (Buscar / Cerrar). */
        dialog:
          "rounded-md border border-[var(--color-border)] px-3 py-2 hover:bg-black/5 transition bg-white cursor-pointer font-body font-normal text-sm normal-case",
        /** Full-viewport dimmer used as a button. */
        scrim:
          "fixed inset-0 z-[1000] bg-black/30 border-0 cursor-default p-0 rounded-none",
        /** Mobile drawer backdrop (hidden on md+). */
        drawerScrim:
          "md:hidden fixed inset-0 z-[990] !p-0 bg-black/30 rounded-none border-0 cursor-default",
      },
      size: {
        small: "px-2 py-1 text-xs",
        medium: "px-3 py-2 text-sm",
        large: "px-4 py-3 text-base",
        icon: "h-10 w-10 !p-0",
        iconGhost:
          "inline-flex items-center justify-center w-10 h-10 !p-0 bg-white hover:bg-black/5 border-0 cursor-pointer",
        lightboxClose:
          "absolute -top-3 -right-3 h-9 w-9 !p-0 rounded-full bg-white/95 text-black shadow-md hover:bg-white font-body normal-case",
      },
      color: {
        primary: "",
        inherit: "",
        default: "",
      },
    },
    defaultVariants: {
      variant: "contained",
      size: "medium",
      color: "primary",
    },
  },
);
