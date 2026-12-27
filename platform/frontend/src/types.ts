// AI-generated (Claude, 2026-12-27), review pending: Vineet
// Mirrors docs/api-contract.md. Change both together.

export type DeploymentStatus = 'QUEUED' | 'IN_PROGRESS' | 'SUCCEEDED' | 'FAILED'

export interface Deployment {
  id: string
  commitSha: string
  status: DeploymentStatus
  createdAt: string
  failureReason: string | null
}

export interface RegisteredApp {
  id: string
  name: string
  repository: string
  branch: string
  port: number
  healthPath: string
  owner: string
  url: string | null
  latestDeployment: Deployment | null
}
