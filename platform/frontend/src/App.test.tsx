// AI-generated (Claude, 2026-12-27), review pending: Vineet
import { cleanup, render, screen } from '@testing-library/react'
import { afterEach, expect, test, vi } from 'vitest'
import { App } from './App'

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})

function stubApi(response: () => Promise<Response>) {
  vi.stubGlobal('fetch', vi.fn(response))
}

test('shows that the API is up', async () => {
  stubApi(async () => Response.json({ status: 'UP' }))
  render(<App />)
  expect(await screen.findByText('API is up')).toBeTruthy()
  expect(fetch).toHaveBeenCalledWith('/api/health', expect.anything())
})

test('shows a problem when the API answers 503 DOWN', async () => {
  stubApi(async () => Response.json({ status: 'DOWN' }, { status: 503 }))
  render(<App />)
  expect(await screen.findByText('API reports a problem')).toBeTruthy()
})

test('shows unreachable when the request fails', async () => {
  stubApi(async () => { throw new TypeError('Failed to fetch') })
  render(<App />)
  expect(await screen.findByText('API is unreachable')).toBeTruthy()
})

test('shows unreachable when the dev proxy returns an empty error', async () => {
  stubApi(async () => new Response('', { status: 502 }))
  render(<App />)
  expect(await screen.findByText('API is unreachable')).toBeTruthy()
})

test('lists the sample apps with their deployment state', () => {
  stubApi(async () => Response.json({ status: 'UP' }))
  render(<App />)
  expect(screen.getByText('demo-app')).toBeTruthy()
  expect(screen.getByText('Deployed')).toBeTruthy()
  expect(screen.getByText('Image scan found a critical vulnerability')).toBeTruthy()
  expect(screen.getByText('Not deployed yet')).toBeTruthy()
})
