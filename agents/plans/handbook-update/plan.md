# handbook-update

**Rank:** 3

## Goal

The catalog version before this update was 0.9.18. The
version installed now is 0.9.19. A later agent brings
the code in line with `agent-handbook changelog 0.9.18`
for that range. This plan does not make those product
edits.

That read is recorded here. Nothing in this repo lags
the range. No `handbook-<topic>` plan was opened.

## Guide

[`handbook.md`](../../handbook.md) Handbook updates, and
[`scripting.md`](../../installed/scripting.md) XDG
directory variables (scripting 2.10.0). Do not copy
them. A newer changelog entry replaces an older one on
the same rule. Skip the older entry. The 0.9.19 entry
replaces the 0.9.15 XDG home rule.

## Changelog range

`agent-handbook changelog 0.9.18` has one new entry.

1. 0.9.19. Any app or script that keeps config, data,
   state, cache, logs, or runtime files uses the XDG
   directory variables in scripting 2.10.0, including a
   program that is not installed. There is no detector
   for a missing XDG system, no `~/.<app>/` default,
   runtime does not fall back to `/tmp`, and logs stay
   in the state home. A program with no install record
   resolves data and state on each run. This replaces
   0.9.15.

## Plans already here

The first `handbook-update` is
`plans/.archived/handbook-update/`. It already said
plans opened before catalog 0.9.18 may omit the
`handbook-` prefix, and it found them by what they
change. That plan is finished and archived. No
`handbook-<topic>` plan was opened for 0.9.18. Later
handbook plans use the prefix.

1. `explore-project` maps architecture, scripts, and
   whether this is a hero demo. It does not set a line
   count, it does not choose XDG homes, and it does not
   disagree with the installed handbook. Not rewritten.
   It stays on the queue.

No plan was rewritten. No plan was dropped. No plan
was taken off [`priority.md`](../../priority.md). This
plan stays off that queue.

## Code

Nothing lags. `handbook-xdg` was not opened.

1. This is a browser page. `scripts/dev.sh`,
   `scripts/build.sh`, `scripts/test.sh`, and
   `scripts/deploy.sh` start Vite, build, say that no
   tests exist, and deploy `dist/`. They do not keep
   config, data, state, cache, logs, or runtime files.
1. The page stores settings in browser `localStorage`.
   That is not an XDG home. `~/.ssh` and `~/.gitconfig`
   are not this rule, and this repo does not use them.
1. No code detects a missing XDG system, defaults to
   `~/.<app>/`, falls runtime back to `/tmp`, or keeps
   logs outside the state home.

## Topic plans

None.

## Checks

1. `catalog_version` in `agents/installed/.meta.toml`
   is 0.9.19.
1. Scripting in that file is 2.10.0.
1. This update does not list this plan on
   [`priority.md`](../../priority.md).
