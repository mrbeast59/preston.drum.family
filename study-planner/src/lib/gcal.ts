import { useSyncExternalStore } from 'react'

import type { Item } from '../data'
import { addDays } from './dates'

// Google Calendar linking uses Google Identity Services in the browser (token
// flow), so the app needs no server secret: the user pastes an OAuth client ID
// from Google Cloud Console once. Events are added to the user's primary
// calendar through the Calendar API.

const CONFIG_KEY = 'study-planner:gcal'
const TOKEN_KEY = 'study-planner:gcal-token'
const SCOPE = 'openid email https://www.googleapis.com/auth/calendar.events'
const CAL_API = 'https://www.googleapis.com/calendar/v3/calendars/primary/events'

type TokenResponse = { access_token?: string; expires_in?: number; error?: string; error_description?: string }
type TokenClient = { requestAccessToken: (overrides?: { prompt?: string }) => void }

declare global {
  interface Window {
    google?: {
      accounts?: {
        oauth2?: {
          initTokenClient: (config: {
            client_id: string
            scope: string
            callback: (resp: TokenResponse) => void
            error_callback?: (err: { type?: string; message?: string }) => void
          }) => TokenClient
          revoke: (token: string, done?: () => void) => void
        }
      }
    }
  }
}

type Stored = { clientId: string; email: string | null }
type Token = { accessToken: string; expiresAt: number }

export type GcalState = {
  clientId: string
  email: string | null
  connected: boolean
  busy: boolean
  error: string | null
}

function readStored(): Stored {
  try {
    const raw = localStorage.getItem(CONFIG_KEY)
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<Stored>
      return { clientId: typeof parsed.clientId === 'string' ? parsed.clientId : '', email: typeof parsed.email === 'string' ? parsed.email : null }
    }
  } catch {
    // Private mode or corrupt data.
  }
  return { clientId: '', email: null }
}

function writeStored(s: Stored) {
  try {
    localStorage.setItem(CONFIG_KEY, JSON.stringify(s))
  } catch {
    // Storage blocked; the connection still works for this visit.
  }
}

function readToken(): Token | null {
  try {
    const raw = sessionStorage.getItem(TOKEN_KEY)
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<Token>
      if (typeof parsed.accessToken === 'string' && typeof parsed.expiresAt === 'number') return parsed as Token
    }
  } catch {
    // Ignore.
  }
  return null
}

function writeToken(t: Token) {
  try {
    sessionStorage.setItem(TOKEN_KEY, JSON.stringify(t))
  } catch {
    // Ignore.
  }
}

function clearToken() {
  try {
    sessionStorage.removeItem(TOKEN_KEY)
  } catch {
    // Ignore.
  }
}

let state: GcalState = (() => {
  const s = readStored()
  return { clientId: s.clientId, email: s.email, connected: !!s.email, busy: false, error: null }
})()
const listeners = new Set<() => void>()

function set(patch: Partial<GcalState>) {
  state = { ...state, ...patch }
  for (const fn of listeners) fn()
}

function subscribe(fn: () => void) {
  listeners.add(fn)
  return () => {
    listeners.delete(fn)
  }
}

/** The shared Google Calendar link status, live across the app. */
export function useGoogleCalendar(): GcalState {
  return useSyncExternalStore(subscribe, () => state, () => state)
}

let gisPromise: Promise<void> | null = null

function loadGis(): Promise<void> {
  if (window.google?.accounts?.oauth2) return Promise.resolve()
  if (!gisPromise) {
    gisPromise = new Promise<void>((resolve, reject) => {
      const s = document.createElement('script')
      s.src = 'https://accounts.google.com/gsi/client'
      s.async = true
      s.onload = () => resolve()
      s.onerror = () => {
        gisPromise = null
        reject(new Error('Could not load Google sign-in. Check your connection and try again.'))
      }
      document.head.appendChild(s)
    })
  }
  return gisPromise
}

async function requestToken(clientId: string, prompt: 'consent' | ''): Promise<TokenResponse> {
  await loadGis()
  const oauth2 = window.google?.accounts?.oauth2
  if (!oauth2) throw new Error('Google sign-in is not available.')
  return new Promise<TokenResponse>((resolve, reject) => {
    const client = oauth2.initTokenClient({
      client_id: clientId,
      scope: SCOPE,
      callback: (resp) => resolve(resp),
      error_callback: (err) => {
        if (err.type === 'popup_closed') reject(new Error('The Google sign-in window closed before you finished.'))
        else reject(new Error(err.message || 'Google sign-in failed.'))
      },
    })
    client.requestAccessToken({ prompt })
  })
}

async function fetchEmail(accessToken: string): Promise<string> {
  try {
    const res = await fetch('https://www.googleapis.com/oauth2/v3/userinfo', { headers: { Authorization: `Bearer ${accessToken}` } })
    if (res.ok) {
      const data = (await res.json()) as { email?: string }
      if (data.email) return data.email
    }
  } catch {
    // Fall through to a generic label.
  }
  return 'your Google account'
}

function message(e: unknown): string {
  return e instanceof Error ? e.message : 'Google Calendar did not answer. Try again.'
}

/** Ask Google for access and remember the link. */
export async function connectGoogleCalendar(clientIdInput: string): Promise<void> {
  const clientId = clientIdInput.trim()
  if (!clientId) {
    set({ error: 'Paste your Google OAuth client ID first.' })
    return
  }
  set({ busy: true, error: null })
  try {
    const resp = await requestToken(clientId, 'consent')
    if (resp.error || !resp.access_token) {
      throw new Error(resp.error_description === 'access_denied' || resp.error === 'access_denied' ? 'Access was not allowed.' : resp.error_description || 'Google did not allow access.')
    }
    const token: Token = { accessToken: resp.access_token, expiresAt: Date.now() + (resp.expires_in ?? 3600) * 1000 }
    writeToken(token)
    const email = await fetchEmail(token.accessToken)
    writeStored({ clientId, email })
    set({ clientId, email, connected: true, busy: false, error: null })
  } catch (e) {
    set({ busy: false, error: message(e) })
  }
}

/** Forget the link and revoke the token at Google. */
export function disconnectGoogleCalendar(): void {
  const token = readToken()
  try {
    if (token) window.google?.accounts?.oauth2?.revoke(token.accessToken)
  } catch {
    // Revoking is best effort.
  }
  clearToken()
  writeStored({ clientId: readStored().clientId, email: null })
  set({ email: null, connected: false, busy: false, error: null })
}

/** A valid access token, refreshed quietly if the last one expired. */
async function ensureToken(): Promise<string> {
  const stored = readStored()
  if (!stored.email) throw new Error('Connect Google Calendar first.')
  const token = readToken()
  if (token && token.expiresAt > Date.now() + 30_000) return token.accessToken
  const resp = await requestToken(stored.clientId, '')
  if (resp.error || !resp.access_token) {
    clearToken()
    writeStored({ clientId: stored.clientId, email: null })
    set({ email: null, connected: false })
    throw new Error('Google Calendar needs you to reconnect. Open settings and connect again.')
  }
  const next: Token = { accessToken: resp.access_token, expiresAt: Date.now() + (resp.expires_in ?? 3600) * 1000 }
  writeToken(next)
  return next.accessToken
}

function eventBody(item: Item) {
  if (item.kind === 'test') {
    return {
      summary: `Test: ${item.title}`,
      description: 'Test from Study Planner.',
      start: { date: item.date },
      end: { date: addDays(item.date, 1) },
      reminders: { useDefault: false, overrides: [{ method: 'popup', minutes: 60 }, { method: 'popup', minutes: 1440 }] },
    }
  }
  // Sessions have a day and a length, not a start time: they go in at 4pm.
  const [y, m, d] = item.date.split('-').map(Number)
  const start = new Date(y!, m! - 1, d!, 16, 0, 0)
  const end = new Date(start.getTime() + Math.max(1, item.minutes) * 60_000)
  const tz = Intl.DateTimeFormat().resolvedOptions().timeZone
  return {
    summary: item.title,
    description: `Study session${item.subtitle ? ` — ${item.subtitle}` : ''} from Study Planner.`,
    start: { dateTime: start.toISOString(), timeZone: tz },
    end: { dateTime: end.toISOString(), timeZone: tz },
    reminders: { useDefault: false, overrides: [{ method: 'popup', minutes: 10 }] },
  }
}

/** Add a session (4pm on its day) or a test (all day) to the primary calendar. */
export async function addToGoogleCalendar(item: Item): Promise<string> {
  const token = await ensureToken()
  const res = await fetch(CAL_API, {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
    body: JSON.stringify(eventBody(item)),
  })
  if (res.status === 401) {
    clearToken()
    throw new Error('Google Calendar access expired. Reconnect in settings.')
  }
  if (!res.ok) throw new Error(`Google Calendar refused the event (${res.status}).`)
  const data = (await res.json()) as { id?: string }
  if (!data.id) throw new Error('Google Calendar did not return the new event.')
  return data.id
}

export async function removeFromGoogleCalendar(eventId: string): Promise<void> {
  const token = await ensureToken()
  const res = await fetch(`${CAL_API}/${encodeURIComponent(eventId)}`, {
    method: 'DELETE',
    headers: { Authorization: `Bearer ${token}` },
  })
  if (res.status === 401) {
    clearToken()
    throw new Error('Google Calendar access expired. Reconnect in settings.')
  }
  if (!res.ok && res.status !== 404 && res.status !== 410) throw new Error(`Google Calendar refused to remove the event (${res.status}).`)
}
