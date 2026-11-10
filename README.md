# Begur FE

npm workspaces monorepo for Vite + React 19 + TypeScript apps. No apps are in the repo yet.

## Architecture

```
apps/<name>/src      one Vite app. Not created yet.
packages/ui/src      shared UI. This is the only src folder today.
package.json         workspaces: apps/* and packages/*
tsconfig.json        TypeScript project references
Dockerfile           builds the workspaces, nginx serves the static files
```

An app is a private package under `apps/<name>` with its own `src`, `index.html`, and `vite.config.ts`. It imports shared UI from `@begur/ui` (`packages/ui/src`). Add the app path to the `references` array in the root `tsconfig.json`.

Root scripts run the same script in every workspace that defines it: `dev`, `build`, `typecheck`, `lint`, `test`, `test:run`, `preview`.

```bash
npm install
npm run typecheck
npm run lint
```

Copy `.env.example` to `.env` when an app needs `VITE_` variables. Both files are read from the repo root. Do not put secrets in `VITE_` variables.

## Docker

```bash
docker build -t begur-fe .
docker run --rm -p 8080:8080 begur-fe
```

`GET /healthz` returns `ok`. When an app exists, copy its `dist` into the image and nginx serves it.

## Committing

```bash
npm run commit
```

Messages follow [Conventional Commits](https://www.conventionalcommits.org/). `pre-commit` runs Oxlint on staged TypeScript. `commit-msg` runs commitlint.
