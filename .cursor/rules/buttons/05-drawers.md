# Buttons: Drawers

## Placement
- Avoid double drawers (do not layer side panels).
- Put primary actions in a drawer **action row immediately after** the scrollable body content (title, fields, alerts) — **not** pinned to the viewport bottom with a flex spacer.
- Keep primary action rightmost in the action row; **16px** between buttons (`theme.spacing(2)`).
- Leave **48px** between the last body field/block and the action row — `mt: theme.spacing(6)` on a sibling `GdsStack` (`@granicus/gds-core/GdsStack`). Do not import `drawerActionsAfterContentSx` from `@gds/components`. Put actions in a **sibling** stack after the content stack so spacing is not doubled with inner `Stack` gaps.
- Long drawer bodies: let **`GdsDrawer` paper** scroll (`overflowY: auto`); actions scroll with content at the end of the stack. Do **not** use a sticky viewport footer that sits over the help FAB.

## Behaviour
- Do not close the drawer without explicit user action.
- Use drawers for contextual tasks/settings; keep the primary page action in the page header, not inside the drawer.

## Spacing
- Use 16px spacing between buttons in drawer action areas unless the drawer component specifies otherwise.

## Agent checks (must pass)
- [ ] No double drawers are introduced.
- [ ] Drawer actions follow body content in document order (no `flex: 1` spacer above actions).
- [ ] **48px** gap before the action row (`mt: theme.spacing(6)` on a sibling `GdsStack`).
- [ ] Primary is rightmost in the action row.
- [ ] Page primary action remains in page header, not in the drawer.
``