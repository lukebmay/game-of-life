# handbook-update

**Rank:** 3

## Goal

The catalog installed here is 0.9.25. It was 0.9.24.
A later agent reads `agent-handbook changelog 0.9.24`
and brings the code in line with that range. This plan
does not make those product edits. It does not copy the
changelog. Each correction is a `handbook-<topic>` plan,
and this file lists them. This plan stays off the queue.

`agents/agent-handbook.toml` lists the ids already
installed, including `modern-web`. The update did not
pass `--all`, so `local-agents` stays uninstalled.

## Guide

[`handbook-updates.md`](../../handbook-updates.md). The
range is `agent-handbook changelog 0.9.24`. A newer entry
replaces an older one on the same rule.

## Checks

`catalog_version` in `agents/installed/.meta.toml` is
`0.9.25`. `agent-handbook update` refreshed `css` to
1.1.3, `html` to 1.1.3, `react` to 1.1.3, `typescript`
to 1.1.2, `scripting` to 2.12.1, and `testing` to 3.1.5.
`css`, `html`, and `react` require `modern-web`, so
`agent-handbook install modern-web` installed it at
1.0.0. It did not pass `--all`, so `local-agents` stays
uninstalled. That is not a plan. It left root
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

Catalog 0.9.25 adds the requires order in Finding a
rule. That paragraph is in `agents/handbook.md`. The
glossary extension and override rows no longer describe
a same-path file, `*.extend.md`, or `*.override.md`.
There is no amend file and no `extends:` link. There
is no `architecture/` directory, so `architecture.md`
stays. `project.md` already titles the section
`What this is`.

## Corrections

No `handbook-<topic>` plan was opened. Nothing lags
the command-words rule. Nothing in the product lags
the requires rule. The missing `modern-web` file was
installed in this update.
