<!-- AI-generated (Claude, 2026-12-08), reviewed and adapted by Prajwal Mishra -->

# ADR 0001: Use GitHub Projects instead of OpenProject for planning

- Status: Accepted
- Date: 2026-12-08
- Decided by: Prajwal Mishra (team lead)

## Context

The project specification lists OpenProject for work packages, sprints and time tracking.
Our code, reviews and CI already live on GitHub. Keeping tasks in a second tool means
linking every PR by hand (`OP#123`) and keeping two systems in sync.

## Decision

We plan and track all work in a GitHub Projects board in the `mini-heroku-team` organization.

- Every task is a GitHub issue; PRs link it with `Closes #<number>`.
- Sprints use an iteration field (one iteration per roadmap week).
- Estimates and time spent are recorded in number fields on the project.

## Consequences

- Issues, PRs, reviews and CI are linked natively, with no extra integration.
- GitHub has no built-in time tracking, so we record time manually in project fields.
- This deviates from the specification; it must be confirmed with the lecturer.
