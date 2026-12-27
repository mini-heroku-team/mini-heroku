<!-- AI-generated (Claude, 2026-12-27), review pending: Vineet -->

# API contract

Status: **Draft**. Vineet, Prajwal and Gurmannat still need to agree on it.

All paths start with `/api`. Bodies are JSON, times are UTC in ISO 8601.

## Health (built)

| Path | Used by | Healthy | Unhealthy |
|---|---|---|---|
| `GET /api/health` | Dashboard | 200, `"status": "UP"` | 503, `"status": "DOWN"` |
| `GET /api/health/liveness` | Kubernetes | 200 | 503 |
| `GET /api/health/readiness` | Kubernetes | 200 | 503 |

Clients read only `status`; the response may contain other fields.

## App (proposed, phase 2)

`GET /api/apps` returns a list of apps. `POST /api/apps` registers one.

```json
{
  "id": "3f0c8f0e-6a53-4f0e-9a51-0d6f3f1f7a01",
  "name": "demo-app",
  "repository": "mini-heroku-team/demo-app",
  "branch": "main",
  "port": 8080,
  "healthPath": "/health",
  "owner": "sample-user",
  "url": "https://demo-app.example.com",
  "latestDeployment": {
    "id": "b2a7c1de-1111-4c5e-8f00-000000000001",
    "commitSha": "4be1f0a9c2d37e5b8a6f1c0d9e8b7a6f5c4d3e2b",
    "status": "SUCCEEDED",
    "createdAt": "2026-12-26T14:05:00Z",
    "failureReason": null
  }
}
```

- The client sends `name`, `repository`, `branch`, `port` and `healthPath`. The server sets the rest.
- `owner` is the GitHub login of the signed-in user, never a value from the request.
- `name` becomes part of the URL: lowercase letters, digits and hyphens, starting with a letter,
  ending with a letter or digit, at most 40 characters, unique.
- `url` is null until the first successful deployment. `latestDeployment` is null before the first one.

## Deployment status (proposed, phase 3)

`QUEUED` → `IN_PROGRESS` → `SUCCEEDED` or `FAILED`. Only `FAILED` has a `failureReason`.

## To decide together

1. Prajwal: does the demo app live in this repository (`demo-app/`) or its own? The contract has no
   field for a subfolder yet.
2. Prajwal: do the name rules fit your domain and Kubernetes naming?
3. Gurmannat: is the GitHub login enough for `owner`, or should we store the numeric GitHub ID,
   which stays the same when someone renames their account?
