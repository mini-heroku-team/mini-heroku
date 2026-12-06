# Mini-Heroku

A cloud-native Platform as a Service (PaaS) deployment platform built with Spring Boot, React, Kubernetes, Google Kubernetes Engine (GKE) and GitHub Actions.

## Overview

Mini-Heroku aims to provide developers with a simplified way to deploy, manage and monitor their applications without having to manage the underlying infrastructure manually.

The platform is designed around cloud-native technologies and automated deployment workflows.

## Technology Stack

| Component | Technology |
|---|---|
| Backend | Java, Spring Boot |
| Frontend | React, TypeScript |
| Containerization | Docker |
| Orchestration | Kubernetes |
| Cloud Infrastructure | Google Kubernetes Engine (GKE) |
| CI/CD | GitHub Actions |
| Container Registry | GitHub Container Registry (GHCR) |
| Database | PostgreSQL |
| Monitoring | Observability stack (to be implemented) |

## Repository Structure

```text
mini-heroku/
├── .github/
│   └── workflows/       # CI/CD workflows
├── demo-app/            # Example application
├── docs/                # Project documentation
├── infrastructure/      # Kubernetes and cloud infrastructure
├── loadtest/            # Performance and load testing
├── platform/
│   ├── backend/         # Spring Boot backend
│   └── frontend/        # React frontend
└── scripts/             # Automation scripts
```

## Development Setup

### Prerequisites

- Git
- Java (compatible with the selected Spring Boot version)
- Node.js and npm
- Docker
- Access to the project GitHub repository

### Clone the repository

```bash
git clone https://github.com/mini-heroku-team/mini-heroku.git
cd mini-heroku
```

## Collaboration

We use a feature-branch workflow.

1. Create a branch for your task.
2. Implement your changes.
3. Commit and push your branch.
4. Open a Pull Request targeting `main`.
5. Get another team member to review your changes.
6. Merge after approval and successful checks.

### Branch naming

- `feature/` – New features
- `fix/` – Bug fixes
- `infra/` – Infrastructure changes
- `ci/` – CI/CD changes
- `docs/` – Documentation changes

## Project Management

- **OpenProject:** Task management,