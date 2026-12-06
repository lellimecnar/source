# Issue tracker: Hermes Kanban board

Tickets for this repo live on the project's Hermes Kanban board (cards), not in GitHub Issues or `.scratch/`.
Specs, plans and decision records stay in the repo where its docs already keep them (`docs/`, ADRs in `docs/adr/`).
Method words map as in the shared `hermes-pocock-skills-binding` skill.

## Operations

- **Publish a ticket**: create blockers first, then the ticket with `kanban_create(assignee=..., parents=[...], workspace_kind="worktree", project=...)`.
  Use the card that verifies integration as a parent, not the build card. For a blocking edge added later, create the child with `initial_status="blocked"`, `kanban_link(parent_id=..., child_id=...)`, then unblock it.
- **Fetch a ticket**: `kanban_show(task_id=...)`.
- **Blocked by**: a card's parents. A ticket is unblocked when every parent is done.
- **Comment / record progress**: `kanban_comment`.
- **Close**: `kanban_complete` with a summary and the PR URL.
- **Specs**: a markdown file in the repo `docs/` tree, linked from the card body.

## Wayfinding operations

Used by `/wayfinder`. The **map** is a parked card; each **child** is a ticket card.

- **Map**: one card, parked, holding the Notes / Decisions-so-far / Fog body.
- **Child ticket**: a card whose body carries the map's card id and `wayfinder:<type>` (`research`, `prototype`, `grilling`, `task`). Add dependency edges only for real blockers.
- **Frontier**: ready, unclaimed child cards of the map. The dispatcher claims AFK tickets; a ticket marked for a human is created blocked and resolved only in a live owner-started session.
- **Claim**: the dispatcher claiming the card (status running).
- **Resolve**: `kanban_complete` with the answer in the summary. Link the unmerged `research/<name>` branch for a research ticket, or durable notes if the worker cannot push. Then add a map comment indexing the resolution (gist + card id).
- Run each ready `research` ticket with the `research` skill as its worker brief.
