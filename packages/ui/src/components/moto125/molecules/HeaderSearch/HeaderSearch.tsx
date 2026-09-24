"use client";

import * as React from "react";
import { Box } from "../../../generic/atoms/Box/Box.js";
import { SearchIcon } from "../../../generic/atoms/icons/icons.js";
import { Portal } from "../../../generic/atoms/Portal/Portal.js";
import { cn } from "../../../../utils/cn.js";
import type { HeaderSearchProps } from "./HeaderSearch.type.js";

export function HeaderSearch({
  onSearch,
  placeholder = "Buscar artículos…",
  className,
}: HeaderSearchProps) {
  const [open, setOpen] = React.useState(false);
  const [q, setQ] = React.useState("");
  const inputRef = React.useRef<HTMLInputElement>(null);

  React.useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    const t = setTimeout(() => inputRef.current?.focus(), 0);
    return () => {
      window.removeEventListener("keydown", onKey);
      clearTimeout(t);
    };
  }, [open]);

  React.useEffect(() => {
    const onGlobalSlash = (e: KeyboardEvent) => {
      if (e.key !== "/") return;
      const el = document.activeElement;
      const tag = (el?.tagName || "").toLowerCase();
      const isEditable =
        tag === "input" ||
        tag === "textarea" ||
        (el as HTMLElement)?.isContentEditable;
      if (!isEditable) {
        e.preventDefault();
        setOpen(true);
      }
    };
    window.addEventListener("keydown", onGlobalSlash);
    return () => window.removeEventListener("keydown", onGlobalSlash);
  }, []);

  const submit = (e?: React.FormEvent) => {
    e?.preventDefault();
    const term = q.trim();
    setOpen(false);
    if (!term) return;
    onSearch?.(term);
  };

  return (
    <Box component="li" className={cn("relative flex items-center", className)}>
      <Box
        component="button"
        type="button"
        className="px-3 py-1.5 hover:bg-black/5 transition inline-flex items-center gap-2 leading-none bg-transparent border-0 cursor-pointer"
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-controls="header-search-dialog"
        onClick={() => setOpen(true)}
      >
        <SearchIcon />
        <Box component="span" className="sr-only">
          Buscar
        </Box>
      </Box>

      {open ? (
        <Portal>
          <Box
            component="button"
            type="button"
            className="fixed inset-0 z-[1000] bg-black/30 border-0 cursor-default p-0"
            aria-hidden="true"
            onClick={() => setOpen(false)}
          />
          <Box
            id="header-search-dialog"
            role="dialog"
            aria-modal="true"
            aria-label="Buscar"
            className="fixed z-[1001] left-1/2 -translate-x-1/2 top-6 w-[min(680px,92vw)] border border-[var(--color-border)] bg-white shadow-[var(--shadow-md)] rounded-lg p-3 font-body font-normal text-base normal-case text-[var(--color-text)]"
          >
            <Box
              component="form"
              onSubmit={submit}
              className="flex items-center gap-2"
            >
              <Box className="relative flex-1">
                <Box
                  component="input"
                  ref={inputRef as never}
                  type="search"
                  name="q"
                  placeholder={placeholder}
                  autoComplete="off"
                  value={q}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                    setQ(e.target.value)
                  }
                  className="w-full rounded-md border border-[var(--color-border)] px-3 py-2 pr-9 outline-none focus:ring-2 focus:ring-[var(--color-primary)] font-body font-normal text-base normal-case"
                  aria-label="Buscar"
                />
                <Box
                  component="span"
                  className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2"
                >
                  <SearchIcon />
                </Box>
              </Box>
              <Box
                component="button"
                type="submit"
                className="rounded-md border border-[var(--color-border)] px-3 py-2 hover:bg-black/5 transition bg-white cursor-pointer font-body font-normal text-sm normal-case"
              >
                Buscar
              </Box>
              <Box
                component="button"
                type="button"
                className="rounded-md border border-[var(--color-border)] px-3 py-2 hover:bg-black/5 transition bg-white cursor-pointer font-body font-normal text-sm normal-case"
                onClick={() => setOpen(false)}
                aria-label="Cerrar"
              >
                Cerrar
              </Box>
            </Box>
          </Box>
        </Portal>
      ) : null}
    </Box>
  );
}
