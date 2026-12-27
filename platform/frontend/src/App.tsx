// AI-generated (Claude, 2026-12-27), review pending: Vineet
import { sampleApps } from './sampleApps'
import type { DeploymentStatus, RegisteredApp } from './types'
import { type ApiHealth, useApiHealth } from './useApiHealth'

const healthLabels: Record<ApiHealth, string> = {
  checking: 'Checking API…',
  up: 'API is up',
  down: 'API reports a problem',
  unreachable: 'API is unreachable',
}

const deploymentLabels: Record<DeploymentStatus, string> = {
  QUEUED: 'Queued',
  IN_PROGRESS: 'Deploying',
  SUCCEEDED: 'Deployed',
  FAILED: 'Failed',
}

const dateFormat = new Intl.DateTimeFormat('en-GB', { dateStyle: 'medium', timeStyle: 'short' })

function AppRow({ app }: { app: RegisteredApp }) {
  const deployment = app.latestDeployment
  return (
    <li className="app">
      <div>
        <h3>{app.name}</h3>
        <p className="muted">
          {app.repository} · {app.branch}
        </p>
        {app.url && <a href={app.url}>{app.url}</a>}
        {deployment?.failureReason && <p className="error">{deployment.failureReason}</p>}
      </div>
      <div className="deployment">
        <span className={`status ${deployment?.status.toLowerCase() ?? 'none'}`}>
          {deployment ? deploymentLabels[deployment.status] : 'Not deployed yet'}
        </span>
        {deployment && (
          <p className="muted">
            <code>{deployment.commitSha.slice(0, 7)}</code> · {dateFormat.format(new Date(deployment.createdAt))}
          </p>
        )}
      </div>
    </li>
  )
}

export function App() {
  const health = useApiHealth()
  return (
    <>
      <header>
        <h1>Mini-Heroku</h1>
        <span role="status" className={`status ${health}`}>
          {healthLabels[health]}
        </span>
      </header>
      <main>
        <h2>Your apps</h2>
        <p className="muted">Showing sample data until app registration is ready.</p>
        <ul>
          {sampleApps.map((app) => (
            <AppRow key={app.id} app={app} />
          ))}
        </ul>
      </main>
    </>
  )
}
