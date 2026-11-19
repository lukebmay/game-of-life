# complete-v0.1.4-v0.7.0-migration

**Rank:** 5

## Goal

Move this project from the `agents` composer handbook onto
`agent-handbook`, translate the flat plans, and triage the queue.

## Guide

Handbook shape only. No product part. The product task named
below was not a prerequisite and was not implemented.

## Rank 5 check

No carried task had to finish before this triage. `explore-project`
is product work (script results, a one-line pitch, and the
hero-demo decision). It does not block the move. It was not
implemented.

## Checks

- [x] Steps 1–3 are done. The live handbook is
      `agents/handbook.md` and `agents/roles/`. There is no
      composer.
- [x] Every plan that was live is in the new plan shape.
      Flat plan files are translated. They are not left as
      the queue.
- [x] Each plan's status was re-read against the new handbook.
- [x] A plan that was waiting was checked again. None stay
      waiting. The old "Pending — next session" line on
      `explore-project` is not a wait the new handbook keeps.
- [x] A plan whose work is already done is closed. This plan
      is that plan. `explore-project` is not done.
- [x] Each remaining plan has a rank, and `priority.md` lists
      them in rank order. This plan was rank 5 until the
      triage finished. It then left the queue.

## Handoff

Done 2026-11-06. Quarantine is `agents/.quarantine/`. Init
seeded the handbook and did not report a flat-file migration.
`agents.py` is the old composer and lives only in the
quarantine. Init did not recreate it. Root `AGENTS.md` is the
seeded kernel, not a generated index.

Languages installed: bash, css, html, javascript, react,
typescript, web-frontend. Skipped zsh because the scripts are
bash. Skipped secrets because this repo has no secret store.
Did not install the web kit. It also installs web-backend and
rest-api, which this app does not use. Did not install the
shell kit. It also installs zsh and pdsh.

Carried the old project file into `project.md` and the old
guide into `architecture.md`. The guide was one file under
500 lines and stayed one file. Glossary, acceptance,
conflicts, and issues had no product facts to add. Left
`human.md`, the old handbook README, the composer, and the
generated index in quarantine. The two `conflicts-resolved`
rows were the old handbook's default retirements. The new
glossary already states those rules, so they were not copied.

No conflict was filed. The old `plans/archived/` trees were
empty and were not copied. `explore-project` is rank 3, not
waiting. This plan is done and is archived so it is not the
queue.
