# Contributing to Mini-Heroku

Thank you for contributing to Mini-Heroku!

## 1. Branching Strategy

The `main` branch contains the integrated project code.

Never push directly to `main`.

Create a separate branch for every task.

Examples:
- feature/user-authentication
- fix/database-connection
- infra/gke-setup
- ci/backend-pipeline
- docs/architecture

## 2. Commit Convention

Use the following format:

<type>(<scope>): <description>

Examples:
- feat(backend): add application registration API
- fix(frontend): fix login validation
- infra(kubernetes): add deployment manifests
- ci(github): add backend test workflow
- docs(readme): update setup instructions

## 3. Development Workflow

1. Pull the latest main branch.
2. Create a feature branch.
3. Implement your changes.
4. Test your implementation.
5. Commit your changes.
6. Push your branch.
7. Open a Pull Request.
8. Request a review from another member.
9. Address review feedback.
10. Merge after approval and successful checks.

## 4. Pull Request Guidelines

Every Pull Request should:

- Have a descriptive title.
- Explain the implemented changes.
- Reference the related OpenProject task.
- Include relevant tests.
- Update documentation when necessary.

## 5. Code Quality

- Keep code readable and maintainable.
- Avoid committing secrets or credentials.
- Do not commit generated build artifacts.
- Write tests for new functionality.
- Keep changes focused on the assigned task.

## 6. Communication

Discuss task assignments and progress in OpenProject.

Use GitHub Pull Requests for technical discussions and code reviews.
