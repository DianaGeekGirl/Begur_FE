# Buttons: Alerts (including validation)

## Placement
- **Form pages:** page-level validation messages appear **between `PageHeader` and the page content stacks** — **full width**, one slot per page (not inside each section stack or grid column).
- **Multi-field** dialogs/drawers: same alert at the **top of scrollable body** content, not in `GdsDialogActions`.
- **Single-field** dialogs/drawers: **no** page-level alert — inline field errors only.
- **`GdsAlert`:** `severity="error"`, standard variant (no `variant` prop), from `@granicus/gds-core/GdsAlert`. Enter with **`GdsGrow`** and unmount when hidden. See **`design-system/patterns/form-validation.md`** and **`.cursor/rules/form-validation.mdc`**.
- Inline validation on **blur** after the user leaves a field; on **Save/Apply**, validate all fields — all invalid fields + page alert when the surface uses one.
- **Do not** disable Save/Apply until the form is complete — see form-validation pattern.
- **Single-field modals:** do not use `autoFocus` with blur validation; focus via `GdsDialog` `TransitionProps.onEntered` + `inputRef` to avoid spurious blur on open.

## Actions within alerts
- Keep alert actions minimal; prefer a single, clear action (e.g., "Review errors") if needed.
- Do not use alert actions as the primary page action.

## Agent checks (must pass)
- [ ] No validation errors on first paint.
- [ ] Page-level errors: alert placement matches form page vs multi-field overlay rules.
- [ ] Single-field overlay: no alert banner; inline errors on blur and Apply.
- [ ] Field-level issues: validated on blur, shown inline after interaction.
- [ ] Alert actions are secondary and minimal.
