import { useUiMessages } from "../../../../../contexts/UiProvider/UiProvider.js";
﻿"use client";

import * as React from "react";
import { Box } from "../../../../generic/atoms/layout/Box/Box.js";
import { Stack } from "../../../../generic/atoms/layout/Stack/Stack.js";
import { Button } from "../../../../generic/atoms/actions/Button/Button.js";
import { IconButton } from "../../../../generic/atoms/actions/IconButton/IconButton.js";
import { Overlay } from "../../../../generic/atoms/feedback/Overlay/Overlay.js";
import { Dialog } from "../../../../generic/atoms/feedback/Dialog/Dialog.js";
import { TextField } from "../../../../generic/atoms/forms/TextField/TextField.js";
import { VisuallyHidden } from "../../../../generic/atoms/typography/VisuallyHidden/VisuallyHidden.js";
import { SearchIcon } from "../../../../generic/atoms/icons/SearchIcon.js";
import { cn } from "../../../../../utils/cn.js";
import type { HeaderSearchProps } from "./HeaderSearch.type.js";

export function HeaderSearch({
  onSearch,
  placeholder = "Buscar artículos…",
  className,
}: HeaderSearchProps) {
  const m = useUiMessages();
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
    <Stack
      component="li"
      direction="row"
      align="center"
      gap="none"
      className={cn(className)}
      sx={{ position: "relative" }}
    >
      <IconButton
        type="button"
        variant="ghost"
        size="comfortable"
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-controls="header-search-dialog"
        onClick={() => setOpen(true)}
      >
        <SearchIcon />
        <VisuallyHidden>Buscar</VisuallyHidden>
      </IconButton>

      {open ? (
        <>
          <Overlay
            variant="backdrop"
            open
            onClose={() => setOpen(false)}
            aria-hidden="true"
          />
          <Dialog
            id="header-search-dialog"
            open
            placement="topCenter"
            aria-label="Buscar"
          >
            <Stack
              component="form"
              direction="row"
              align="center"
              gap="sm"
              onSubmit={submit}
            >
              <TextField
                ref={inputRef}
                type="search"
                name="q"
                placeholder={placeholder}
                autoComplete="off"
                value={q}
                onChange={(e) => setQ(e.target.value)}
                aria-label="Buscar"
                endAdornment={<SearchIcon />}
              />
              <Button
                type="submit"
                variant="outlined"
                size="small"
                sx={{
                  font: "body",
                  fontWeight: "normal",
                  fontSize: "sm",
                  textTransform: "normalCase",
                }}
              >
                Buscar
              </Button>
              <Button
                type="button"
                variant="outlined"
                size="small"
                onClick={() => setOpen(false)}
                aria-label="Cerrar"
                sx={{
                  font: "body",
                  fontWeight: "normal",
                  fontSize: "sm",
                  textTransform: "normalCase",
                }}
              >
                Cerrar
              </Button>
            </Stack>
          </Dialog>
        </>
      ) : null}
    </Stack>
  );
}
