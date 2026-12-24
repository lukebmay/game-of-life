# Project

When to use: What this product is, who it is for, and the stack.

**Owner:** human. Agents may propose edits. Apply them only as
[Changing the guide](plans/README.md#changing-the-guide) says.

**This is the only file you must fill out after `agent-handbook init`.**

## What this is

Conway's Game of Life as a portfolio page for Luke May. Visitors edit
a cell board and run generations in the browser. The app is React,
TypeScript, and Vite. Deploy copies `dist/` to
`luke@lukemay.com:/home/luke/www/game-of-life`.

The document title is `Conway's Game of Life — Luke B. May`. The
description is `Conway's Game of Life. Edit a cell board and run generations in the browser.`
The canonical address is `https://lukemay.com/game-of-life/`. A
shared link shows that title and that description.

How it is built: [`architecture.md`](./architecture.md). Words:
[`glossary.md`](./glossary.md). Product checks:
[`acceptance.md`](./acceptance.md). Bugs:
[`issues.md`](./issues.md).

## Stack

React, TypeScript, and Vite. Zustand holds the board and the app
settings. Tailwind CSS and daisyUI style the page.

## Conventions

None named.

## Scripts

Names match `package.json`. Run them with npm:

- `dev` starts the Vite dev server.
- `build` runs `tsc -b` and then `vite build`.
- `preview` serves the `dist/` build.
- `lint` runs ESLint.
- `type-check` runs `tsc -b`.
- `test` prints that no tests are defined and exits successfully.
- `clean` runs `tsc -b --clean` and removes `dist/`.
- `rebuild` runs `clean`, then `build`.

How a click or a tick becomes the next board is
[`architecture.md`](./architecture.md).
