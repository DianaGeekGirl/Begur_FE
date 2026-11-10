# Buttons: Page content (forms, grids, dashboards)

## General
- Avoid placing the page’s primary action deep in content; prefer the page header action area.
- In-content buttons should be contextual (row actions, section actions) not global.

## Form pages
- Full spec: **`design-system/patterns/form-page-content.md`** and **`.cursor/rules/form-page-content.mdc`** (24px stacks, grid columns, `standard` fields, labels, hints, one Save).
- Validate fields on blur; on Save validate all fields and show page-level validation — **`design-system/patterns/form-validation.md`** and **`.cursor/rules/form-validation.mdc`**.
- **`GdsAlert`** (`@granicus/gds-core/GdsAlert`) once per page — between the shell header and content stacks (full width), not inside each section; hidden until failed Save. `@granicus/gds-core` has no `FormPageValidationAlert` export.
- Save stays enabled; do not use `disabled={!isValid}` on the primary action.

## Grid pages and dashboards
- Keep vertical spacing between sections at 0px for grid pages and dashboards.
- Use toolbar patterns for utility actions (filters, grouping, clear) rather than adding random button rows.

## Button groups
- Use 16px spacing between buttons unless the host component specifies otherwise.

## Agent checks (must pass)
- [ ] Form pages: 24px section spacing; page-level errors appear in an alert at top of content.
- [ ] Grid/dashboards: no extra vertical section spacing added.
- [ ] In-content buttons are contextual; global primary action remains in header.