// AI-generated (Claude, 2026-12-27), review pending: Vineet
// Placeholder data until GET /api/apps exists (phase 2).
import type { RegisteredApp } from './types'

export const sampleApps: RegisteredApp[] = [
  {
    id: '3f0c8f0e-6a53-4f0e-9a51-0d6f3f1f7a01',
    name: 'demo-app',
    repository: 'mini-heroku-team/demo-app',
    branch: 'main',
    port: 8080,
    healthPath: '/health',
    owner: 'sample-user',
    url: 'https://demo-app.example.com',
    latestDeployment: {
      id: 'b2a7c1de-1111-4c5e-8f00-000000000001',
      commitSha: '4be1f0a9c2d37e5b8a6f1c0d9e8b7a6f5c4d3e2b',
      status: 'SUCCEEDED',
      createdAt: '2026-12-26T14:05:00Z',
      failureReason: null,
    },
  },
  {
    id: '3f0c8f0e-6a53-4f0e-9a51-0d6f3f1f7a02',
    name: 'todo-api',
    repository: 'sample-user/todo-api',
    branch: 'main',
    port: 3000,
    healthPath: '/healthz',
    owner: 'sample-user',
    url: null,
    latestDeployment: {
      id: 'b2a7c1de-1111-4c5e-8f00-000000000002',
      commitSha: '91d2c7e3a4b5f60718293a4b5c6d7e8f90a1b2c3',
      status: 'FAILED',
      createdAt: '2026-12-26T16:40:00Z',
      failureReason: 'Image scan found a critical vulnerability',
    },
  },
  {
    id: '3f0c8f0e-6a53-4f0e-9a51-0d6f3f1f7a03',
    name: 'landing-page',
    repository: 'sample-user/landing-page',
    branch: 'develop',
    port: 80,
    healthPath: '/',
    owner: 'sample-user',
    url: null,
    latestDeployment: null,
  },
]
