# Buttons: Toasts / snackbars

## Placement
- Show toasts/snackbars top centre of the screen width, 24px below the top edge of the screen area.
- **Mobile (`md` and below):** 24px below the fixed mobile top bar (`theme.spacing(3)` under that bar), over the page header area — not under the top bar.

## Behaviour
- Use snackbars for brief notifications about actions performed (completed work, confirmation, issue, error).
- Show snackbars for "slow reader read time" plus 0.5 seconds.
- Animate the snackbar into view from the top with `GdsSlide` (`@granicus/gds-core/GdsSlide`) and `direction="down"`.
- The snackbar content is a filled `GdsAlert` (`@granicus/gds-core/GdsAlert`, `variant="filled"`) with its default severity icon. Do not use `standard` or `outlined`. Do not import `@mui/material`.
  - **Completed work:** `severity="success"`
  - **Confirmation:** `severity="info"`
  - **Issue:** `severity="warning"`
  - **Error:** `severity="error"`

## Actions within snackbars
- Keep actions rare; prefer one optional action (e.g., "Undo") when it prevents harm.
- Do not place primary workflow actions inside snackbars.

## Agent checks (must pass)
- [ ] Toast/snackbar appears top-centre, 24px below top edge.
- [ ] Toast/snackbar slides in from the top.
- [ ] Auto-dismiss timing follows slow-reader + 0.5s guidance.
- [ ] Snackbar actions are optional and never primary actions.
- [ ] Content is a filled `GdsAlert`: success when work is complete, info for a confirmation, warning for an issue, error for an error, with the default icon.