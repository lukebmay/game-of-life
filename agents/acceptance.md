# Product checks

When to use: Checking whether the product still does what it should.

**Owner:** human. Agents may propose edits. Apply them only as
[Changing the guide](plans/README.md#changing-the-guide) says.

This file is an incomplete list of what the product should do, written
so a test can confirm it. The handbook calls it acceptance. It is not
the design. Bugs live in [`issues.md`](./issues.md).

## When to run

Test the change you just made with the checks that change names.
The checks in this file are a periodic acceptance, not that test.

Run them after a large workload, about once or twice a week, or
once at the end of a stretch of active development that is landing
many changes. A change that cannot affect product behavior does not
wait on this run. That includes the handbook and documentation.
The push rule is catalog `git.md`.

When a plan ships and gets archived, promote into this
document a plan acceptance check that stays durable, only as
[Changing the guide](plans/README.md#changing-the-guide) says.

When a new plan would change old behavior, **amend this file**
only as
[Changing the guide](plans/README.md#changing-the-guide)
says, before or with the plan.

## Required minimum

- The board starts paused. With no saved game, the grid is an
  empty 40 by 40.
- Play runs generations. Pause stops the clock and does not compute
  another generation.
- While paused, Step advances one generation. Step, Randomize, and
  Clear are disabled while the board is running.
- A cell click toggles that cell, paused or running.
- While paused, Clear empties the board. Randomize fills about the
  configured percent (default 30) and does not step.
- Rows and columns accept only integers from 10 through 200. The
  overlap of the old grid stays. Cells with no old value stay dead.
- A running board pauses after the configured minutes. The default
  is 5. Zero does not arm that timer.
- `npm test` says that no tests are defined and exits 0.
- `npm run dev` serves Vite on 127.0.0.1 port 5173. It does not call
  `npm run dev` again. `npm run dev -- --help` exits 0 and does not
  start the server.
- `package.json` pins both the `vite` dependency and `overrides.vite`
  to `npm:rolldown-vite@7.1.12`.
- `npm run deploy plan` prints `rsync -avz --delete` of `dist/` to
  `luke@lukemay.com:/home/luke/www/game-of-life` and exits 0. It does
  not build and it does not rsync.
- Tests confirm these gestures; they are not a substitute for them.
- A regression is a test that fails without the fix and passes with it. Do not keep a second ledger of failure classes.

## Notes

Confirm the way [`testing.md`](./testing.md) (project or catalog) describes.
