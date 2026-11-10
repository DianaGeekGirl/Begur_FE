# Buttons: Page headers

## Placement
- In the header region, right-align page buttons.
- Title + description sit in the header; page buttons are separate and right-aligned.
- Keep the primary action rightmost.

## Layout hint (implementation-agnostic)
- Use a right-aligned container for the action group.
- Prefer an inline-flex row layout for buttons.

## Spacing
- Use a 16px gap between buttons in the header action area.

## Mobile
- Below `md`, replace the header action buttons with one overflow control that opens downward, with the action label shown beside each icon. The button uses the more icon, and switches to close while open. `@granicus/gds-core` has no speed-dial export; do not import `@mui/material` SpeedDial. Name the conflict before adding that dependency.
- Keep the same actions as the desktop header. Do not put title-row utilities (such as Hide filters) in the dial.

## Title-row utilities (`titleUtilities`)
`PageHeader` has a second, separate slot for **page-scoped view controls** — controls that change how the current page is displayed rather than acting on data.

- Right-aligned on the **title row**, level with the title and description.
- **Small text button**, with a leading icon where one reads clearly.
- **One control.** If a page needs several, it needs a spec, not a longer row.
- **Never** the page's primary action, and never a substitute for the `actions` slot.
- On mobile it drops to its own right-aligned row under the description.

Current use: the datagrid **HIDE FILTERS / SHOW FILTERS** toggle — `design-system/patterns/datagrid-page-guidelines.md` §9.1–9.2. A control placed here must own state that survives the thing it toggles being unmounted.

## Agent checks (must pass)
- [ ] Header buttons container is right-aligned.
- [ ] Primary action is rightmost.
- [ ] Gap between buttons is 16px.
- [ ] `titleUtilities` holds at most one small, page-scoped view control — not a data action.