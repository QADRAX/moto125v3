"use client";

import * as React from "react";
import { DialogSection } from "../../../atoms/feedback/DialogSection/DialogSection.js";
import { Show } from "../../../atoms/layout/Show/Show.js";
import { VisuallyHidden } from "../../../atoms/typography/VisuallyHidden/VisuallyHidden.js";
import { DialogHeader } from "../DialogHeader/DialogHeader.js";
import { useSlots } from "../../../../../types/useSlots.js";
import { useSearchCombobox, useSearchShortcut } from "./SearchDialog.hooks.js";
import { searchDialogStyles } from "./SearchDialog.styles.js";
import { searchListboxId } from "./SearchDialog.utils.js";
import type { SearchDialogProps } from "./SearchDialog.type.js";

/**
 * Search palette: header, combobox field, scrolling results and footer.
 * The host owns the query and the results; focus stays in the field while the
 * arrow keys move `activeIndex`.
 */
export function SearchDialog({
  open,
  onOpenChange,
  query,
  onQueryChange,
  onSubmit,
  labels,
  children,
  footer,
  optionCount = 0,
  activeIndex = -1,
  onActiveIndexChange,
  onOptionSelect,
  status,
  pending = false,
  shortcutKey = "/",
  shortcutModKey = "k",
  id = "search-dialog",
  slots,
  slotProps,
}: SearchDialogProps) {
  const inputRef = React.useRef<HTMLInputElement>(null);
  const close = () => onOpenChange(false);
  useSearchShortcut({
    shortcutKey,
    shortcutModKey,
    onOpen: () => onOpenChange(true),
  });
  const combobox = useSearchCombobox({
    id,
    open,
    query,
    optionCount,
    activeIndex,
    onActiveIndexChange,
    onOptionSelect,
    onSubmit,
  });

  const titleId = `${id}-title`;
  const descriptionId = `${id}-description`;
  const slot = useSlots(searchDialogStyles, {
    slots,
    slotProps,
    extras: {
      overlay: { open, onClose: close },
      dialog: {
        id,
        open,
        onClose: close,
        initialFocusRef: inputRef,
        "aria-labelledby": titleId,
        "aria-describedby": labels.description ? descriptionId : undefined,
      },
      form: { onSubmit: combobox.onFormSubmit },
      field: {
        value: query,
        onValueChange: onQueryChange,
        labels,
        pending,
        inputRef,
        slotProps: {
          field: {
            role: "combobox",
            "aria-autocomplete": "list",
            "aria-expanded": optionCount > 0,
            "aria-controls": optionCount > 0 ? searchListboxId(id) : undefined,
            "aria-activedescendant": combobox.activeId,
            onKeyDown: combobox.onKeyDown,
          },
        },
      },
    },
  });

  if (!open) return null;

  return (
    <>
      <slot.overlay.Component {...slot.overlay.props} />
      <slot.dialog.Component {...slot.dialog.props}>
        <DialogHeader
          title={labels.title}
          titleId={titleId}
          description={labels.description}
          descriptionId={descriptionId}
          onClose={close}
          closeLabel={labels.close}
        />
        <DialogSection variant="toolbar">
          <slot.form.Component {...slot.form.props}>
            <slot.field.Component {...slot.field.props} />
          </slot.form.Component>
        </DialogSection>
        <VisuallyHidden role="status">{status}</VisuallyHidden>
        {children != null ? (
          <DialogSection variant="list" aria-busy={pending}>
            {children}
          </DialogSection>
        ) : null}
        {footer != null ? (
          // Keyboard hints: no use (and no room) on phones.
          <Show from="sm">
            <DialogSection variant="footer">{footer}</DialogSection>
          </Show>
        ) : null}
      </slot.dialog.Component>
    </>
  );
}
