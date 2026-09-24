"use client";

import * as React from "react";
import { Box } from "../../../generic/atoms/Box/Box.js";
import { Button } from "../../../generic/atoms/Button/Button.js";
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
    <Box component="li" variant="navSearchItem" className={cn(className)}>
      <Button
        type="button"
        variant="navSearch"
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-controls="header-search-dialog"
        onClick={() => setOpen(true)}
      >
        <SearchIcon />
        <Box component="span" variant="srOnly">
          Buscar
        </Box>
      </Button>

      {open ? (
        <Portal>
          <Button
            type="button"
            variant="scrim"
            aria-hidden="true"
            onClick={() => setOpen(false)}
          />
          <Box
            id="header-search-dialog"
            role="dialog"
            aria-modal="true"
            aria-label="Buscar"
            variant="searchPanel"
          >
            <Box component="form" onSubmit={submit} variant="searchForm">
              <Box variant="searchFieldWrap">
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
                  variant="searchInput"
                  aria-label="Buscar"
                />
                <Box component="span" variant="searchIconSlot">
                  <SearchIcon />
                </Box>
              </Box>
              <Button type="submit" variant="dialog">
                Buscar
              </Button>
              <Button
                type="button"
                variant="dialog"
                onClick={() => setOpen(false)}
                aria-label="Cerrar"
              >
                Cerrar
              </Button>
            </Box>
          </Box>
        </Portal>
      ) : null}
    </Box>
  );
}
