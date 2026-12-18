import { Stack } from "../../../../shared/atoms/layout/Stack/Stack.js";
import { Kbd } from "../../../../shared/atoms/typography/Kbd/Kbd.js";
import { Text } from "../../../../shared/atoms/typography/Text/Text.js";
import { SEARCH_DIALOG_KEYS } from "./SearchDialogHints.constants.js";
import type { SearchDialogHintsProps } from "./SearchDialogHints.type.js";

/** Keyboard legend of the search dialog. */
export function SearchDialogHints({ labels }: SearchDialogHintsProps) {
  return (
    <Stack direction="row" align="center" gap="md" aria-hidden="true">
      {SEARCH_DIALOG_KEYS.map(({ id, keys }) => (
        <Stack key={id} direction="row" align="center" gap="xs">
          {keys.map((key) => (
            <Kbd key={key}>{key}</Kbd>
          ))}
          <Text component="span" variant="meta" mb="none">
            {labels[id]}
          </Text>
        </Stack>
      ))}
    </Stack>
  );
}
