import type { PageBandProps } from "./PageBand.type.js";

/** Full-width surface whose content lines up with the site header. */
export function PageBand({ children }: PageBandProps) {
  return (
    <header className="border-b border-[var(--color-border)] bg-[var(--color-surface)]">
      <div className="mx-auto flex w-full max-w-page flex-col gap-6 px-4 pt-8 pb-6 sm:px-6 md:gap-8 md:pt-10 md:pb-8">
        {children}
      </div>
    </header>
  );
}
