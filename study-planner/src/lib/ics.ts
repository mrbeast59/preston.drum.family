import type { Item } from '../data'
import { addDays } from './dates'

// Apple Calendar has no browser sign-in for websites, so linking works through
// a calendar file (.ics). The planner builds one with the same event times it
// uses for Google Calendar: sessions at 4pm on their day, tests all day. Opening
// the file hands it to Apple Calendar (or the default calendar app) to add.

const PRODID = '-//Study Planner//Study Planner//EN'

function pad(n: number) {
  return String(n).padStart(2, '0')
}

/** 'YYYYMMDD' from 'YYYY-MM-DD'. */
function icsDate(iso: string): string {
  return iso.replace(/-/g, '')
}

/** 'YYYYMMDDTHHMMSS' in local time (floating, so it stays at 4pm anywhere). */
function icsLocal(d: Date): string {
  return `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}T${pad(d.getHours())}${pad(d.getMinutes())}${pad(d.getSeconds())}`
}

/** UTC stamp for DTSTAMP. */
function icsUTC(d: Date): string {
  return `${d.getUTCFullYear()}${pad(d.getUTCMonth() + 1)}${pad(d.getUTCDate())}T${pad(d.getUTCHours())}${pad(d.getUTCMinutes())}${pad(d.getUTCSeconds())}Z`
}

/** Escape text per RFC 5545 section 3.3.11. */
function esc(s: string): string {
  return s.replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\r?\n/g, '\\n')
}

/** Fold a content line at 75 octets, continuing with a leading space. */
function fold(line: string): string {
  const enc = new TextEncoder()
  if (enc.encode(line).length <= 75) return line
  const out: string[] = []
  let cur = ''
  let bytes = 0
  for (const ch of line) {
    const b = enc.encode(ch).length
    if (bytes + b > 75) {
      out.push(cur)
      cur = ` ${ch}`
      bytes = 1 + b
    } else {
      cur += ch
      bytes += b
    }
  }
  if (cur) out.push(cur)
  return out.join('\r\n')
}

function startOfSession(item: Item): Date {
  const [y, m, d] = item.date.split('-').map(Number)
  return new Date(y!, m! - 1, d!, 16, 0, 0)
}

function eventLines(item: Item, stamp: string): string[] {
  const isTest = item.kind === 'test'
  const summary = isTest ? `Test: ${item.title}` : item.title
  const description = isTest
    ? 'Test from Study Planner.'
    : `Study session${item.subtitle ? ` — ${item.subtitle}` : ''} from Study Planner.`
  const lines = [
    'BEGIN:VEVENT',
    `UID:${item.id}@study-planner`,
    `DTSTAMP:${stamp}`,
  ]
  if (isTest) {
    lines.push(`DTSTART;VALUE=DATE:${icsDate(item.date)}`, `DTEND;VALUE=DATE:${icsDate(addDays(item.date, 1))}`)
  } else {
    const start = startOfSession(item)
    const end = new Date(start.getTime() + Math.max(1, item.minutes) * 60_000)
    lines.push(`DTSTART:${icsLocal(start)}`, `DTEND:${icsLocal(end)}`)
  }
  lines.push(`SUMMARY:${esc(summary)}`, `DESCRIPTION:${esc(description)}`)
  const reminders = isTest ? [-60] : [-10]
  for (const minutes of reminders) {
    lines.push(
      'BEGIN:VALARM',
      `TRIGGER:-PT${Math.abs(minutes)}M`,
      'ACTION:DISPLAY',
      `DESCRIPTION:${esc(summary)}`,
      'END:VALARM',
    )
  }
  lines.push('END:VEVENT')
  return lines
}

/** A complete iCalendar file with the given cards. */
export function itemsToICS(items: Item[]): string {
  const stamp = icsUTC(new Date())
  const sorted = [...items].sort((a, b) => (a.date === b.date ? a.order - b.order : a.date < b.date ? -1 : 1))
  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    `PRODID:${PRODID}`,
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    ...sorted.flatMap((item) => eventLines(item, stamp)),
    'END:VCALENDAR',
  ]
  return lines.map(fold).join('\r\n') + '\r\n'
}

function slug(s: string): string {
  return (
    s
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '')
      .slice(0, 48) || 'event'
  )
}

/** Hand a calendar file to the browser so its calendar app can open it. */
export function downloadICS(items: Item[], filename: string): void {
  const blob = new Blob([itemsToICS(items)], { type: 'text/calendar;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  a.style.display = 'none'
  document.body.appendChild(a)
  a.click()
  a.remove()
  // Safari may read the blob after the click returns.
  window.setTimeout(() => URL.revokeObjectURL(url), 60_000)
}

/** Download one card as a calendar file for Apple Calendar. */
export function addToAppleCalendar(item: Item): void {
  downloadICS([item], `study-planner-${slug(item.title)}.ics`)
}

/** Download every planned card (or the ones given) as one calendar file. */
export function exportToAppleCalendar(items: Item[]): void {
  downloadICS(items, 'study-planner.ics')
}
