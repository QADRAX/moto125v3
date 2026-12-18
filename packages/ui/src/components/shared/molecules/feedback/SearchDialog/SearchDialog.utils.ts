/** Id of the `role="listbox"` element inside the dialog. */
export function searchListboxId(dialogId: string): string {
  return `${dialogId}-listbox`;
}

/** Id every option must carry for `aria-activedescendant` to resolve. */
export function searchOptionId(dialogId: string, index: number): string {
  return `${dialogId}-option-${index}`;
}

/** Next highlighted option; `-1` is the input, so arrows wrap through it. */
export function moveActiveIndex(
  current: number,
  step: 1 | -1,
  count: number,
): number {
  if (count <= 0) return -1;
  const slots = count + 1;
  return ((current + 1 + step + slots) % slots) - 1;
}

export function isEditableElement(el: Element | null): boolean {
  if (!el) return false;
  return (
    /^(input|textarea|select)$/i.test(el.tagName) ||
    (el as HTMLElement).isContentEditable === true
  );
}
