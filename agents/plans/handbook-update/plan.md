# handbook-update

**Rank:** 3

## Goal

The installed handbook is catalog 0.9.37. Before this
update it was 0.9.36. The tester sentences were carried
into the role files in this update. A behavior change
does not get a tester. This update does not make product
edits. It stays off the queue. The older notes stay below.

game-of-life's installed handbook was catalog 0.9.36. Before that
update it was 0.9.33. A later agent reads
`agent-handbook changelog 0.9.33` and brings the code in line
with that range. Skip the `0.9.28` heading. That install already
happened. A newer entry replaces an older one on the same rule.
This plan does not make those product edits. It does not copy
the changelog. Each correction is a `handbook-<topic>` plan, and
this file lists them. This plan stays off the queue.

The previous update in this file was 0.9.25 to 0.9.28. That
range is done.

## Guide

[`handbook-updates.md`](../../handbook-updates.md). The range
is `agent-handbook changelog 0.9.28`, after the `0.9.28` heading.

## Checks

`catalog_version` in `agents/installed/.meta.toml` is
`0.9.37`. Root `AGENTS.md` names
`agents/installed/handbook.md`. That file is installed.
`agents/handbook.md` is gone. It had no `extends:`.
`agent-handbook update` did not pass `--all` or `--force`.
No file moved out of `agents/installed/`. This plan is absent
from [`../../priority.md`](../../priority.md).

## This tree

The handbook plans opened for 0.9.18 are finished.
Later handbook plans use the `handbook-` prefix. The first
`handbook-update` in this repo says so. Plans opened before
0.9.18 may lack that prefix. Find those by what they change.
None are still open.

`agents/architecture.md` is a rewritten guide. There is no
`agents/architecture/facts.md`. This update does not edit
the guide and does not open a plan to remove
`architecture.md`.

`agents/handbook-updates.md` was still the 0.9.28 seed, so
this update copied the current seed. `agents/roles/tester.md`
is the new seed. The project had no tester role to keep.

`agents/roles/developer.md` and
`agents/roles/code-reviewer.md` are not the seed. This update
added the follow-through sentences and did not replace the
files. A behavior change gets a tester. The role does not
tell anyone to re-run the whole acceptance list. The
regression role did not gain that duty.

These files are rewritten, so the seed change was not
applied: `agents/issues.md`, `agents/plans/README.md`, and
`agents/roles/orchestrator.md`. They still point at
`architecture.md`. `plans/README.md` still uses `_bugs` and
the older disposable-pass wording. The orchestrator role
still says to read every architecture part, which
`architecture.md` also says. Do not replace those files to
chase the catalog.

## What the range does here

`0.9.29` is when a disposable pass closes a miss. No product
code runs that pass. The rewritten plan and orchestrator
files keep the older wording on purpose. No topic plan.

`0.9.30` is the `bash` tag on a shared shell example. The
product README already uses that tag. No topic plan.

`0.9.31` is which check follows which kind of change, and
that a behavior change gets a tester. That rule is installed
`testing.md` plus the role sentences above. This repo has no
integration suite and no agent promote step to remove.
`acceptance.md` is already the product list. No topic plan.

`0.9.32` is the same check rule, marking an open issue the
change can affect, and scanning living plans after a
decision changes. The scan for this update is below. The
orchestrator sentence in `0.9.32` is replaced by `0.9.33`.
No topic plan.

`0.9.33` adds `Accepted:` on a goal block, compares an
unmarked issue or plan to that goal before a test, and
reads more architecture only when the prompt says to.
`acceptance.md` stays the product list. A slice is complete
when catalog `testing.md` says so. No goal block is in the
guide. No product code lags. No topic plan.

`0.9.26` and `0.9.27` are shellrc commands. This repo does
not ship them. They are outside this range's new work.

## Corrections

No `handbook-<topic>` plan was opened.

## Alignment

Open issues: none. The living product plan is
[`explore-project`](../explore-project/plan.md). It still
asks for script results, a one-line pitch, and the
hero-demo decision. `architecture.md` still describes this
product and says not to redraw it as a snapshot of
leftovers. The plan was left. Nothing was dropped, and no
issue was closed.

## Catalog 0.9.36

The installed catalog was 0.9.36. Before that update it was
0.9.33. A later agent reads `agent-handbook changelog 0.9.33`.
A newer entry replaces an older one on the same rule. This
plan does not make product edits.

`0.9.36` replaces the 0.9.29 close. A nest pass does not
close a miss the person still sees. That sighting does not
become a new row.

The developer stops when the edit is named. The symbol
search stays in the repository. The review is the diff.
Those sentences were added to the role files. The files
were not replaced. A sentence the project added stays.

`0.9.34` and `0.9.35` are the facts seed. A rewritten
`architecture/facts.md` was left as it is. This update did
not create `agents/architecture.md`.

`plans/README.md` is rewritten, so the disposable-pass
seed was not copied over it. Where that file already
keeps a miss open when the person still sees it, that
sentence stays.

## Catalog 0.9.37

The installed catalog is 0.9.37. Before this update it was
0.9.36. A later agent reads `agent-handbook changelog 0.9.36`.
A newer entry replaces an older one on the same rule. This
plan does not make product edits.

`0.9.37` replaces the rule that a behavior change gets a
tester. The developer, while developing, runs tests to see
the baseline, to experiment, and to verify the behavior.
The reviewer, when the code looks like it might be wrong,
runs a test to confirm that problem. The reviewer does not
run the suite as a routine. The orchestrator does not assign
a tester for a behavior change. A tester is a suite run or
an acceptance run, outside that loop. A rename, a test-only
edit, and a tool bump still do not get a tester.

The tester sentences were carried into the role files in this
update: `agents/roles/developer.md`,
`agents/roles/code-reviewer.md`, `agents/roles/orchestrator.md`,
`agents/roles/tester.md`, and `agents/handbook-updates.md`.
The files were not replaced. A sentence the project added
stays. No duty to re-run the whole acceptance list was
added. That duty was not added to the regression role.
No product edit. No new topic plan. This plan stays off
the queue.
