# handbook-update

**Rank:** 3

## Goal

The catalog installed here is 0.9.24. It was 0.9.23.
A later agent reads `agent-handbook changelog 0.9.23`
and brings the code in line with that range. This plan
does not make those product edits. It does not copy the
changelog. Each correction is a `handbook-<topic>` plan,
and this file lists them. This plan stays off the queue.

`agents/agent-handbook.toml` was written from the ids
already installed. The declaration script printed no
`note:` line, so no installed id was left out.

## Guide

[`handbook-updates.md`](../../handbook-updates.md). The
range is `agent-handbook changelog 0.9.23`. A newer entry
replaces an older one on the same rule.

## Checks

`catalog_version` in `agents/installed/.meta.toml` is
`0.9.24`. `agent-handbook update` refreshed `scripting`
to 2.12.0. It did not pass `--all`, so `local-agents`
stays uninstalled. That is not a plan. It left root
`AGENTS.md`. It did not restore `agents.py`. It did not
migrate a legacy layout. No file moved out of
`agents/installed/`. This plan is absent from
[`../../priority.md`](../../priority.md).

## This tree

The handbook plans opened for 0.9.18 are finished.
That `handbook-update` is archived. Later handbook
plans use the `handbook-` prefix.

Read on this update. Archived plans and
`agents/.quarantine/` were not reopened.

- `explore-project` maps architecture, scripts, and
  whether this is a hero demo. It does not tell an
  agent to keep a reserved-name list, to reject a user
  label because it equals a command word, or to put a
  user label in a command slot. Not rewritten. It stays
  on the queue.

Catalog 0.9.24 changed no handbook seeds.
`agents/handbook.md`, the role files,
`agents/plans/README.md`, and the architecture files
were left.

## Corrections

No `handbook-<topic>` plan was opened. Nothing lags
the command-words rule.
