import { IconButton } from "../../../atoms/actions/IconButton/IconButton.js";
import { DialogSection } from "../../../atoms/feedback/DialogSection/DialogSection.js";
import { CloseIcon } from "../../../atoms/icons/CloseIcon.js";
import { Box } from "../../../atoms/layout/Box/Box.js";
import { Show } from "../../../atoms/layout/Show/Show.js";
import { Stack } from "../../../atoms/layout/Stack/Stack.js";
import { Heading } from "../../../atoms/typography/Heading/Heading.js";
import { Text } from "../../../atoms/typography/Text/Text.js";
import type { DialogHeaderProps } from "./DialogHeader.type.js";

/** Title, description and close button. Sealed: every dialog shares it as is. */
export function DialogHeader({
  title,
  titleId,
  description,
  descriptionId,
  leading,
  action,
  closeRef,
  onClose,
  closeLabel,
}: DialogHeaderProps) {
  return (
    <DialogSection variant="header">
      <Stack
        direction="row"
        align={leading || description ? "start" : "center"}
        justify="between"
        gap="md"
      >
        <Box minWidthZero grow>
          {leading}
          <Heading level={2} appearance="dialog" id={titleId}>
            {title}
          </Heading>
          {description ? (
            <Text variant="caption" mt="xs" mb="none" id={descriptionId}>
              {description}
            </Text>
          ) : null}
        </Box>
        {action ? <Show from="sm">{action}</Show> : null}
        <IconButton
          ref={closeRef}
          size="medium"
          aria-label={closeLabel}
          onClick={onClose}
          sx={{ shrink: 0 }}
        >
          <CloseIcon size={18} />
        </IconButton>
      </Stack>
    </DialogSection>
  );
}
