# Architecture

When to use: Which product part. Open this index, then the one
part the task names.

**Owner:** human. Agents may propose edits; apply only with explicit permission.

This file is the index of the guide: how the product is supposed
to work, including the vision that the code has not reached yet.
It records what has worked and warns about what has failed. It
is not a snapshot of today's tree, not a log of bugs, and not a
ban on a better design. Bugs live in [`issues.md`](./issues.md).

Each part of the guide lives in one file under
[`architecture/`](./architecture/). This file says how those
parts fit and which file to open. It does not restate a part.
When `architecture/` does not exist yet, this file is the whole
guide until the parts are split out.

The orchestrator reads this index and every part file. That rule
is [`roles/orchestrator.md`](roles/orchestrator.md). Another agent
opens this index and the one part the task names.

Words: [`glossary.md`](./glossary.md). When work is complete:
[`acceptance.md`](./acceptance.md). How work is run is
[`handbook.md`](handbook.md). Stone is the stone row in
[`glossary.md`](./glossary.md).

Gaps between this guide and the running code are closed with a plan.
Do not rewrite the guide to describe leftovers.

## This file can be wrong

This file is what we **currently believe**. It is not a proof. It
will change. An old sentence is not kept because it is old. The
same rule covers every file under `architecture/`.

A better design is welcome. Bring it to the orchestrator with the
argument. If a sentence in this guide is **directionally wrong** (the
structure or the product intent, not a leftover in the code),
**stop work on that issue**. Do not paper over it with a second
path. Do not silently edit the guide. Do not silently change the
code to match a sentence you suspect is stale. We meet. Write the
new sentence in the part it belongs to only when the human says to:
what is true, who does it, and what it does not cover. One sentence
of why when the choice is easy to undo the wrong way. Do not write
what was rejected, and do not record the incident.

**Why this paragraph exists:** agents treated this file as
unchangeable, then hid misses behind fallbacks.

Code that merely lags this guide is a plan, not a meeting. A meeting
is for when the guide itself looks like the mistake.

## What is being built

A portfolio page that runs Conway's Game of Life in the browser.
React and TypeScript on Vite. One UI, two Zustand stores, a pure step
function, and a DOM board. No plugin host.

## How the parts fit

`architecture/` is not split out. The sections below are the parts.

| Piece | Owns | Must not own |
| --- | --- | --- |
| UI | Chrome, settings, and the `GameStage` play clock | Conway rules and the next grid |
| Simulation | `gol.ts`: one wrapped generation | React, stores, timers, and the DOM |
| Game store | Size, boolean grid, pause, and board mutations | Painting and the play clock |
| App store | Theme, colors, delay, auto-pause, fill %, panels, debug | Grid and step function |
| Rendering | CSS-grid divs of the current booleans | Choosing the next generation |

Paths and the settings list are in Notes. Control flow names which
function writes the next board.

## Control flow

The board starts paused. The in-code default is an empty 40 by 40
grid. A saved game store replaces that default on load (see Notes).

### Play

1. The visitor clicks Play in `Controls`.
2. If the game store's `isPaused` is true, `Controls` calls
   `resetRenderStats` on the app store, then `toggleIsPaused` on the
   game store. If the board was already running, `Controls` only
   toggles pause. Neither call computes a generation.
3. `GameStage`'s effect sees `isPaused` false and calls `advanceStep`
   on the game store immediately.
4. `advanceStep` sets `board` to the grid returned by
   `calculateNextState` in `src/engine/gol.ts`.
5. The simulation allocates a new grid of the same size. For each cell
   it counts the eight neighbors, wrapping row and column with modulo.
   Two live neighbors leave the cell as it is. Three live neighbors
   make the cell alive. Any other count makes it dead.
6. `Board` reads `board` and passes each boolean to a `Cell`. The class
   `cell-alive` or `cell-dead` paints `--alive-color` or `--dead-color`.
7. `GameStage` schedules that same step with `setTimeout`, waiting
   `stateTransitionDelay` milliseconds from the app store. The default
   is 200. The store accepts an integer from 0 through 10000.
8. Pause or unmount clears that timeout and does not compute another
   generation. The effect also restarts when delay, debug visibility,
   `advanceStep`, or `updateRenderStats` changes. A restart while
   running calls `advanceStep` once, then waits the current delay.

When debug info is visible, `GameStage` calls `updateRenderStats` with
the current time before `advanceStep`. That write does not change the board.

### Step

While `isPaused` is true, the Step button in `Controls` calls
`advanceStep` once. The same game-store and simulation path runs.
`Controls` does not start a timeout. It disables Step, Randomize, and
Clear while the board is running.

### Cell edit

`Cell` handles `onMouseUp` and calls `toggleCell(row, col)` on the game
store, which flips that one boolean. The handler does not call the
simulation and does not read `isPaused`. `Board` repaints from the
updated grid.

### Clear and randomize

While paused, Clear calls `clearBoard`. That replaces `board` with
`initEmptyBoard(rows, cols)` and does not run a generation.

While paused, Randomize calls `randomizeBoard`. The game store reads
`autoFillAlivePercentage` from the app store (default 30, allowed 0
through 100). It sets each cell alive when a new draw, from 0 up to
but not including 100, is below that percent. It does not call
`calculateNextState`. Random fill stays in the game store because the
percent is a setting, not a life rule.

### Resize

`BoardDimensions` calls `setRows` or `setCols` on the game store. The
store accepts only integers from 10 through 200. `GameStage`'s effect
then calls `setBoard` with a new empty grid of that size and copies the
overlapping rectangle from the previous grid. Cells with no old value
stay dead. Cells past the new size are dropped. This path does not call
`calculateNextState`.

### Auto-pause

`GameStage` mounts `useAutoPause`. When the board is running and
`autoPauseAfterMinutes` is greater than 0, the hook waits that many
minutes, then calls `toggleIsPaused`. It does not step. The default is
5. The store accepts an integer from 0 through 1440. Zero means the
hook does not arm the timer.

## Notes

UI code lives under `src/components` and `src/hooks`. The simulation is
`src/engine/gol.ts` (`initEmptyBoard`, `calculateNextState`). The game
store is `src/store/gameStore.ts` plus `boardSlice.ts`
(`toggleCell`, `advanceStep`, `clearBoard`, `randomizeBoard`,
`setBoard`). The app store is `src/store/appStore.ts`: theme, board
colors, grid visibility, step delay, auto-pause minutes, random-fill
percent, panel flags, and debug counters. Rendering is `Board.tsx`,
`Cell.tsx`, and the cell rules in `src/index.css`.

The play clock stays in `GameStage`, not in `gol.ts`, so a single step
and a running loop remain different callers of one pure function.
Putting the timeout inside the simulation would make every generation wait.

`Board` paints divs. It does not draw on a canvas, so the cell that
receives the pointer event is the cell `toggleCell` flips. Do not add a
second board renderer.

Wrapping lives only inside `calculateNextState`. The UI must not keep a
second neighbor test that clips at the border.

Both stores use Zustand `persist`. The game key is
`game-of-life_game-store`. The app key is `game-of-life_app-store`.
After a reload, those saved values win over the in-code defaults.

`App` mounts `useTheme`, which sets `data-theme` and `colorScheme` on
the document element from `isDarkMode`. `useSyncBoardColors` copies the
light or dark palette into `boardBgColor`, `boardFgColor`, and
`boardGridColor`. `Board` publishes those as `--dead-color`,
`--alive-color`, and `--grid-color`. The simulation never reads a
color.

Before React starts, the inline script in `index.html` reads the
app-store key and sets the same theme attributes, so the first paint
matches the saved theme. That script does not read or write the board.

The `vite` dependency and the npm `overrides` field both pin
`rolldown-vite` at 7.1.12. Leave that pin until the human changes it.

There is no plugin API. A new behavior is a change to the layers above,
not a registration hook.

## Scripts

`scripts/dev.sh` execs `node_modules/.bin/vite` on 127.0.0.1 port
5173. It does not call `npm run dev`. That npm script is this file,
so calling it from here would start the script again. The process
stays in the foreground until Ctrl+C. `--port N` and `--port=N`
override the port. Extra arguments after the known flags go to
Vite. `--help` and `--version` exit 0 and do not start the server.
If the Vite binary is missing, the script exits 127 and tells you
to run `npm install` in this directory.

`scripts/build.sh` runs `npm run rebuild`. Rebuild runs `clean`,
then `tsc -b`, then `vite build`. It does not call `npm run dev`.
The `build`, `clean`, and `rebuild` entries in `package.json` stay.
`deploy.sh` calls `build.sh` unless the location is `plan` or
`--skip-build` is set.

`scripts/test.sh` says that no tests are defined and exits 0.

`scripts/deploy.sh` needs the lukemay.com monorepo. It exits 1 when
`scripts/common.sh` is missing above this tree. Otherwise it builds
`dist/`, then runs `rsync -avz --delete` of `dist/` to
`luke@lukemay.com:/home/luke/www/game-of-life`. `--delete` applies
only to that remote directory. `plan` prints that rsync and exits 0.
It does not build and does not rsync. `dry-run` is the same rsync
plus `--dry-run`, and it still contacts the host. `live` is the
default. `--skip-build` rsyncs the existing `dist/` and does not
rebuild.

Why the rsync line is not copied into this tree: it lives in the
monorepo's `scripts/common.sh`.

## Which file

There is no `architecture/` directory. This file is the whole guide.
Open the section the task names.

| When the task is about | Read |
| --- | --- |
| What the page is, and which layer owns a fact | What is being built, and How the parts fit |
| Play, pause, and the step clock | Control flow, Play |
| One manual generation | Control flow, Step |
| Editing one cell | Control flow, Cell edit |
| Clear and randomize | Control flow, Clear and randomize |
| Changing rows or columns | Control flow, Resize |
| Stopping after a number of minutes | Control flow, Auto-pause |
| Paths, persistence, theme, or the Vite pin | Notes |
| Scripts, the Vite port, rebuild, or deploy | Scripts |
