import { IconButton } from "../../../../shared/atoms/actions/IconButton/IconButton.js";
import { SearchIcon } from "../../../../shared/atoms/icons/SearchIcon.js";
import type { HeaderSearchProps } from "./HeaderSearch.type.js";

/** Search trigger shared by the desktop nav and the mobile bar. */
export function HeaderSearch({
  labels,
  open = false,
  onOpen,
}: HeaderSearchProps) {
  return (
    <IconButton
      variant="ghost"
      size="medium"
      aria-label={labels.open}
      aria-haspopup="dialog"
      aria-expanded={open}
      aria-keyshortcuts="/ Control+K Meta+K"
      onClick={onOpen}
    >
      <SearchIcon size={20} />
    </IconButton>
  );
}
