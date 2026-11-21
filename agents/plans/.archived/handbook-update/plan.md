# handbook-update

**Rank:** 3

## Goal

The catalog version before this update was 0.9.15. The
version installed now is 0.9.18. A later agent brings
the code in line with `agent-handbook changelog 0.9.15`
for that range. This plan does not make those product
edits.

That read is recorded here. Nothing in this repo lags
the range. No `handbook-<topic>` plan was opened.

## Guide

[`handbook.md`](../../handbook.md), the Source files
section and Handbook updates. Do not copy them. A newer
changelog entry replaces an older one on the same rule.
Skip the older entry. The 5000 line rule replaces the
3000 line count. Do not apply a 3000 line rule.

## Changelog range

- 0.9.16. A source file aims for under 1200 ordinary
  lines. Do not pack lines to meet the count. A split
  noticed during other work is a later file-size plan.
  A file the user leaves large is recorded in the
  directory index. The next counts are 1500, then 1800,
  2000, 2200, then about 200.
- 0.9.17. A program that is one source file, and a
  script that is the whole program, stays one file
  until it passes 5000 lines. After the user leaves it
  large, the next looks are 6000, then 7000, then 8000.
  This replaces the 3000 line count.
- 0.9.18. This plan names the catalog version from
  before the update and the version installed now.
  Code that lags is a plan named `handbook-<topic>`.
  Related corrections share one plan. This file lists
  them.
- 0.9.15 is part of `agent-handbook changelog 0.9.15`.
  An installable app reads `<APP>_CONFIG_HOME`,
  `<APP>_DATA_HOME`, `<APP>_STATE_HOME`,
  `<APP>_CACHE_HOME`, and `<APP>_RUNTIME_DIR`. The
  resolver is the only reader of the XDG variables.
  This repo was already on catalog 0.9.15.

## Plans already here

This is the first `handbook-update` in this repo. Plans
opened before catalog 0.9.18 may omit the `handbook-`
prefix. They were found by what they change, not only
by the prefix.

- `explore-project` maps architecture, scripts, and
  whether this is a hero demo. It does not set a line
  count and it does not disagree with the installed
  handbook. Not rewritten. It stays on the queue.
- `plans/.archived/complete-v0.1.4-v0.7.0-migration`
  is done. It records that the guide stayed one file
  because it was under 500 lines. That is what already
  happened. It does not tell a later agent to split a
  file. Not rewritten. Not on the queue.

No plan was rewritten. No plan was taken off
[`../../priority.md`](../../priority.md).

## Code

Nothing lags.

- No product source file is over 1200 lines. The
  longest is
  `src/components/features/Help/Instructions.tsx` at
  251 lines. Each script is under 100 lines. None is
  a one-file program or a whole-program script being
  split under 5000 lines.
- No plan says 1000 lines. No plan splits a one-file
  program or a whole-program script.
- This is a browser page. The scripts start Vite,
  build, test, and deploy `dist/`. They are not an
  installable app, and they do not read XDG homes.
  The 0.9.15 resolver rule does not apply.

## Topic plans

None.

## Checks

- `catalog_version` in `agents/installed/.meta.toml`
  is 0.9.18.
- This update does not list this plan on
  [`../../priority.md`](../../priority.md).
