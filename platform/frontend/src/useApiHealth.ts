// AI-generated (Claude, 2026-12-27), review pending: Vineet
import { useEffect, useState } from 'react'

export type ApiHealth = 'checking' | 'up' | 'down' | 'unreachable'

const POLL_INTERVAL_MS = 10_000
const TIMEOUT_MS = 5_000

export async function fetchApiHealth(): Promise<ApiHealth> {
  try {
    const response = await fetch('/api/health', { signal: AbortSignal.timeout(TIMEOUT_MS) })
    // Spring sends JSON with HTTP 503 when a check fails, so read the body
    // whatever the HTTP status is. A proxy error has no JSON and lands in catch.
    const body: { status?: string } = await response.json()
    if (!body.status) return 'unreachable'
    return body.status === 'UP' ? 'up' : 'down'
  } catch {
    return 'unreachable'
  }
}

export function useApiHealth(): ApiHealth {
  const [health, setHealth] = useState<ApiHealth>('checking')

  useEffect(() => {
    let active = true
    const check = async () => {
      const result = await fetchApiHealth()
      if (active) setHealth(result)
    }
    void check()
    const timer = setInterval(check, POLL_INTERVAL_MS)
    return () => {
      active = false
      clearInterval(timer)
    }
  }, [])

  return health
}
