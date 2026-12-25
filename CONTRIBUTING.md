<!-- AI-generated (Claude, 2026-12-08), reviewed and adapted by Prajwal Mishra -->

# Contributing to Mini-Heroku

Thank you for contributing to Mini-Heroku!
These rules follow section 13 of our project specification
(with one deviation: we track work in GitHub Projects instead of OpenProject, see `docs/adr/`). A clean Git history is part of the grade.

## 1. Branching Strategy

The `main` branch contains the integrated project code. It is protected:
a pull request, one approval from another member and a green CI run are required.
Nobody can push to `main` directly.

Create a short-lived branch for every task and merge it within a few days.
Include the GitHub issue number of the task.

| Prefix    | Use for                                   | Example                              |
|-----------|-------------------------------------------|--------------------------------------|
| `feat/`   | New functionality                         | `feat/12-app-registration-api`    |
| `fix/`    | Bug fixes                                 | `fix/31-database-connection`      |
| `infra/`  | Kubernetes, GKE, Helm, Docker, CI/CD      | `infra/15-gke-setup`              |
| `docs/`   | Documentation only                        | `docs/8-architecture`             |

## 2. Commit Convention

We use [Conventional Commits](https://www.conventionalcommits.org/):

```text
<type>(<optional scope>): <description>
```

Allowed types: `feat`, `fix`, `docs`, `ci`, `build`, `test`, `refactor`, `perf`, `chore`.

Examples:
- `feat(api): add application registration endpoint`
- `fix(frontend): fix login validation`
- `build(k8s): add deployment manifests`
- `ci: add backend test workflow`
- `docs: add GCP setup guide`
- `chore: extend .gitignore`

Note: `infra` is a branch prefix, not a commit type. Infrastructure commits use `build`, `ci` or `feat` with a scope, e.g. `build(helm): add platform chart`.

## 3. Development Workflow

1. Pick or create an issue on the GitHub Projects board and assign it to yourself.
2. Pull the latest `main`.
3. Create a branch (see section 1).
4. Implement and test your changes locally.
5. Commit using Conventional Commits.
6. Push your branch and open a pull request.
7. Request a review from another member (CODEOWNERS suggests the right person).
8. Address review feedback and resolve all conversations.
9. Merge with **Squash and merge** after approval and green checks.

## 4. Pull Request Guidelines

Every pull request must:

- Have a **Conventional Commit title**, e.g. `feat(api): validate webhook signatures`.
  We squash-merge, so the PR title becomes the commit message on `main`.
- Link its issue with `Closes #123` in the description, so the issue closes and moves to Done on merge.
- Explain the changes and how they were tested.
- Include relevant tests and documentation updates.
- Stay small and focused on one task.

Only squash merging is enabled. Merged branches are deleted automatically.

## 5. AI Usage (course rule)

The course allows AI, but its use must be visible and everyone must be able to
explain all code in the final presentation. See [AI_USAGE.md](AI_USAGE.md).

- Files mostly written by AI start with: `AI-generated (<tool>, <date>), reviewed and adapted by <name>`.
- Larger AI blocks inside a file are wrapped in `AI-START` / `AI-END` comments.
- Commits with AI code carry the trailer `AI-Assisted: yes`
  (e.g. `git commit -m "feat: ..." -m "AI-Assisted: yes"`).
- Add every labelled file or block to the log in `AI_USAGE.md`.
- Nobody merges AI code they cannot explain line by line. Reviewers ask at least one "why" question on such PRs.

## 6. Code Quality and Security

- Keep code readable and maintainable.
- Never commit secrets or credentials. Use `.env` files (ignored by Git) and commit a `.env.example` with placeholder values.
- Do not commit generated build artifacts.
- Write tests for new functionality.
- Keep changes focused on the assigned task.

## 7. Communication

Plan and track work on the GitHub Projects board (backlog, sprints, estimates and time spent).
Every task is a GitHub issue. Log your estimate and the time you actually spent in the issue's project fields.
Use GitHub pull requests for technical discussions and code reviews.
Record important technical decisions as short ADRs in `docs/adr/`.
