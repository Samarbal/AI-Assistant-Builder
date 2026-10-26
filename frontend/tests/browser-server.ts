import { spawn } from 'node:child_process'
import { once } from 'node:events'
import { dirname, join } from 'node:path'
import { setTimeout as delay } from 'node:timers/promises'
import type { FullConfig } from '@playwright/test'

export const browserBaseURL = 'http://127.0.0.1:4173'

export default async function browserServerSetup(config: FullConfig) {
  const projectRoot = dirname(config.configFile!)
  const server = spawn(process.execPath, [
    join(projectRoot, 'node_modules', 'vite', 'bin', 'vite.js'),
    '--mode', 'browser-test', '--host', '127.0.0.1', '--port', '4173', '--strictPort',
  ], {
    cwd: projectRoot,
    env: {
      ...process.env,
      VITE_SUPABASE_URL: 'https://auth.example.test',
      VITE_SUPABASE_PUBLISHABLE_KEY: 'sb_publishable_browser_test_only',
    },
    stdio: ['ignore', 'pipe', 'pipe'],
    windowsHide: true,
  })

  let startupError: Error | undefined
  let startupOutput = ''
  const captureStartupOutput = (chunk: Buffer) => {
    startupOutput = `${startupOutput}${chunk.toString('utf8')}`.slice(-2000)
  }
  server.stdout?.on('data', captureStartupOutput)
  server.stderr?.on('data', captureStartupOutput)
  server.once('error', error => { startupError = error })

  const stopServer = async () => {
    if (server.exitCode !== null || server.signalCode !== null || server.pid === undefined) return
    const exited = once(server, 'exit')
    if (!server.kill()) {
      if (server.exitCode !== null || server.signalCode !== null) return
      throw new Error('Browser test Vite server could not be stopped.')
    }
    let timer: ReturnType<typeof setTimeout> | undefined
    try {
      await Promise.race([
        exited.then(() => undefined),
        new Promise<never>((_, reject) => {
          timer = setTimeout(() => reject(new Error('Browser test Vite server did not exit during teardown.')), 5000)
        }),
      ])
    } finally {
      if (timer) clearTimeout(timer)
    }
  }

  try {
    const deadline = Date.now() + 30_000
    while (Date.now() < deadline) {
      if (startupError) throw new Error('Browser test Vite server failed to start.')
      if (server.exitCode !== null || server.signalCode !== null) {
        const safeOutput = startupOutput.replace(/[\r\n]+/g, ' ').replace(/\s+/g, ' ').trim()
        throw new Error(`Browser test Vite server exited before becoming ready (code ${server.exitCode ?? 'unknown'}). ${safeOutput}`)
      }
      try {
        const response = await fetch(browserBaseURL, { signal: AbortSignal.timeout(1000) })
        if (response.ok) return stopServer
      } catch { /* Wait for the loopback server to become ready. */ }
      await delay(100)
    }
    throw new Error('Browser test Vite server did not become ready within 30 seconds.')
  } catch (error) {
    await stopServer().catch(() => undefined)
    throw error
  }
}
