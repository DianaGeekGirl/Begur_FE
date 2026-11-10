# Begur FE

Public marketing site for Begur Coffee LLP (`apps/site`), plus shared UI in `packages/ui`.

## Clone and run

Run these from a terminal, in order.

1. Clone the repo.

   ```bash
   git clone https://github.com/DianaGeekGirl/Begur_FE.git
   cd Begur_FE
   ```

2. Install the packages. This creates the root `node_modules`. That folder is the only package install the site needs.

   ```bash
   npm install
   ```

3. Start the local server.

   ```bash
   npm run dev
   ```

4. Open [your provided address]. The dev server prints it when it starts.

5. Hard-refresh the browser after a code change if the page looks stale.

`npm run dev` may create `apps/site/node_modules`. That folder is Vite’s cache, not a second copy of the packages. The root `node_modules` is the one to keep.

## Stop the server

1. When `npm run dev` is running in the foreground, press Ctrl+C in that terminal.

2. When a new `npm run dev` reports that port 5180 is already in use, the previous server is still running. Find its process id and stop it.

   ```bash
   lsof -nP -iTCP:5180 -sTCP:LISTEN
   kill <pid>
   ```

   The process id is the number in the `PID` column. After it exits, start the server again with `npm run dev`.

## Check the site

1. Install the test browser once.

   ```bash
   npx playwright install chromium
   ```

2. With the dev server still running, run the end-to-end checks.

   ```bash
   npm run test:e2e
   ```

3. Typecheck.

   ```bash
   npm run typecheck
   ```

4. Build the static site.

   ```bash
   npm run build
   ```

## Design

The site follows the Granicus Design System. The documents live in `design-system/`, and the matching rules live in `.cursor/rules/`.

Pages use `Gds*` components from `@granicus/gds-core`, one component per import path. Colour and spacing come from the theme in `apps/site/src/main.tsx` and the brand tokens in `apps/site/src/brand.ts`. Sections are separated by surface colour and spacing. Copy, buttons, and page structure follow those design-system documents.

## Photo placeholders

Every picture is a named slot in `apps/site/src/photos.ts`. The files sit in `apps/site/public/photos/`.

To replace a picture later:

1. Put the new file in `apps/site/public/photos/`.
2. Point that slot in `photos.ts` at the new file.

The page layout stays the same. Slots that share a subject today, such as the home People card and the People hero, are separate so one can change without moving the other.

`groveCanopy` is reserved and is not on a page yet.

## Standards

Security, logging, dependency injection, object design, and SOLID are applied to this site as follows.

### Security (OWASP)

- Contact checks live in `apps/site/src/pages/contact-form.ts`. A thank-you message appears only after those checks pass.
- Full name keeps letters and spaces. Mobile number keeps 10 digits. Email must look like an email address. Each field has a maximum length.
- The form does not send the enquiry to a server.
- Pages do not render raw HTML.
- Instagram and LinkedIn open with `rel="noopener noreferrer"`.
- Photo addresses come from `photos.ts`. A visitor cannot supply a background URL.

### Logging

The contact form does not write names, mobile numbers, or email addresses to a log. The enquiry stays in the browser until the visitor leaves the page.

### Dependency injection, object design, and SOLID

- Pages call small modules. `photos.ts` owns image slots. `contact-form.ts` owns field checks. A page does not rebuild those rules inline.
- Each module has one job.
- The UI is composed from functions and components. This repo does not use class components.
- Replacing a photo or a contact rule does not require rewriting the page structure.

## Architecture

```
apps/site/src        Begur marketing site (Vite + React 19 + TypeScript)
packages/ui/src      shared UI
package.json         workspaces: apps/* and packages/*
tsconfig.json        TypeScript project references
Dockerfile           builds the workspaces, nginx serves the static files
```

The site is the private package `@begur/site`. It has its own source, page, and Vite config:

- `apps/site/src`
- `apps/site/index.html`
- `apps/site/vite.config.ts`

It imports shared UI from `@begur/ui`. Root scripts run the same script in every workspace that defines it: `dev`, `build`, `typecheck`, `lint`, `test`, `test:run`, `preview`.

## Docker

```bash
docker build -t begur-fe .
docker run --rm -p 8080:8080 begur-fe
```

`GET /healthz` returns `ok`.

## Committing

```bash
npm run commit
```

Messages follow [Conventional Commits](https://www.conventionalcommits.org/). `pre-commit` runs Oxlint on staged TypeScript. `commit-msg` runs commitlint.
