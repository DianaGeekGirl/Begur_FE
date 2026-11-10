# Buttons: Modals / dialogs

## Placement
- Put actions in the modal/dialog footer region; keep primary action rightmost within the footer action group.
- Keep header and footer fixed; allow only the content region to scroll.

## Behaviour
- Do not close dialogs without an explicit user action.
- Keep primary actions visible; use sticky footer actions rather than burying actions below long scroll.

## Spacing
- Use 16px spacing between footer buttons unless the dialog component specifies otherwise.

## Mobile
- Footer actions wrap (`flexWrap: 'wrap'`, `gap: 2`); reset the theme's sibling `marginLeft` so wrapped rows align.
- Below `md`, every footer button is 100% width and stacks in source order (secondary first, primary last).

## Copy
- Dialog titles are questions or actions; body copy has no full stop.

## Accessibility
- Preserve focus order; ensure minimum 24px hit area.

## Agent checks (must pass)
- [ ] Modal content scrolls; header/footer are fixed.
- [ ] Primary action is rightmost in footer actions.
- [ ] Actions are not placed inside the scrollable content region.
- [ ] Footer actions wrap and buttons are 100% width below `md`.