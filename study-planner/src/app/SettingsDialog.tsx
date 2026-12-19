import { CalendarCheck2, CalendarPlus, ExternalLink } from 'lucide-react'
import { useEffect, useState } from 'react'

import { Button } from '../components/Button'
import { Dialog } from '../components/Dialog'
import { Field, FieldGroup, Input, Segmented } from '../components/Field'
import { breakOptions, dailyLimitOptions, focusOptions, type Item, type Settings } from '../data'
import { connectGoogleCalendar, disconnectGoogleCalendar, useGoogleCalendar } from '../lib/gcal'
import { exportToAppleCalendar } from '../lib/ics'
import { formatDuration } from '../lib/format'

/** Daily limit and the focus timer's rhythm. */
export function SettingsDialog({
  open,
  settings,
  items,
  onClose,
  onSave,
}: {
  open: boolean
  settings: Settings
  items: Item[]
  onClose: () => void
  onSave: (s: Settings) => void
}) {
  const [draft, setDraft] = useState(settings)
  useEffect(() => {
    if (open) setDraft(settings)
  }, [open, settings])

  return (
    <Dialog
      open={open}
      onClose={onClose}
      title="Planner settings"
      description="A daily limit flags days that hold too much. The focus timer splits sessions into blocks with breaks."
      footer={
        <>
          <Button variant="ghost" onClick={onClose} className="ml-auto">
            Cancel
          </Button>
          <Button onClick={() => onSave(draft)}>Save</Button>
        </>
      }
    >
      <div className="space-y-5 pb-3">
        <FieldGroup label="Daily limit" hint={draft.dailyLimit ? `${formatDuration(draft.dailyLimit)} a day` : 'Off'}>
          <Segmented
            name="Daily limit"
            value={draft.dailyLimit}
            options={dailyLimitOptions}
            onChange={(v) => setDraft((d) => ({ ...d, dailyLimit: v }))}
            format={(v) => (v ? formatDuration(v).replace(' min', 'm') : 'Off')}
          />
        </FieldGroup>
        <FieldGroup label="Focus block">
          <Segmented name="Focus block" value={draft.focusMinutes} options={focusOptions} onChange={(v) => setDraft((d) => ({ ...d, focusMinutes: v }))} format={(v) => `${v}m`} />
        </FieldGroup>
        <FieldGroup label="Break">
          <Segmented name="Break" value={draft.breakMinutes} options={breakOptions} onChange={(v) => setDraft((d) => ({ ...d, breakMinutes: v }))} format={(v) => `${v}m`} />
        </FieldGroup>
        <GoogleCalendarSection />
        <AppleCalendarSection items={items} />
      </div>
    </Dialog>
  )
}

function AppleCalendarSection({ items }: { items: Item[] }) {
  return (
    <section aria-label="Apple Calendar" className="space-y-3 border-t border-line pt-5">
      <h3 className="text-[15px] font-semibold tracking-[-0.01em]">Apple Calendar</h3>
      <p className="text-[14px] leading-[1.45] text-ink-soft">
        Apple Calendar does not let websites add events directly. Instead, the planner makes a calendar file (.ics). Open the file and Apple Calendar adds the events
        (sessions at 4pm on their day, tests all day). You can also use a card's ••• menu to add one card at a time.
      </p>
      <div className="flex flex-wrap items-center gap-2">
        <Button variant="secondary" size="sm" disabled={items.length === 0} onClick={() => exportToAppleCalendar(items)}>
          <CalendarPlus size={15} aria-hidden />
          Add all to Apple Calendar
        </Button>
        {items.length === 0 && <span className="text-[13px] text-ink-soft">Nothing planned yet.</span>}
      </div>
    </section>
  )
}

function GoogleCalendarSection() {
  const gcal = useGoogleCalendar()
  const [clientId, setClientId] = useState(gcal.clientId)
  useEffect(() => {
    setClientId(gcal.clientId)
  }, [gcal.clientId])

  return (
    <section aria-label="Google Calendar" className="space-y-3 border-t border-line pt-5">
      <div className="flex items-baseline justify-between gap-3">
        <h3 className="text-[15px] font-semibold tracking-[-0.01em]">Google Calendar</h3>
        {gcal.connected && (
          <span className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#157a4a]">
            <CalendarCheck2 size={15} aria-hidden />
            Linked
          </span>
        )}
      </div>
      {gcal.connected ? (
        <>
          <p className="text-[14px] leading-[1.45] text-ink-soft">
            Linked to <span className="font-medium text-ink">{gcal.email ?? 'your Google account'}</span>. Use a card's ••• menu to add a session (4pm on its day) or an
            all-day test, and to remove it again.
          </p>
          <Button variant="secondary" size="sm" onClick={disconnectGoogleCalendar}>
            Disconnect Google Calendar
          </Button>
        </>
      ) : (
        <>
          <p className="text-[14px] leading-[1.45] text-ink-soft">
            Paste an OAuth client ID from Google Cloud Console to link your calendar. Enable the Google Calendar API, pick a Web application client, and add this site's
            address to its authorized JavaScript origins.
          </p>
          <Field label="Google OAuth client ID" hint="Ends in .apps.googleusercontent.com" error={gcal.error ?? undefined}>
            <Input
              value={clientId}
              onChange={(e) => setClientId(e.target.value)}
              placeholder="123456-abc.apps.googleusercontent.com"
              autoComplete="off"
              spellCheck={false}
              aria-invalid={!!gcal.error || undefined}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault()
                  void connectGoogleCalendar(clientId)
                }
              }}
            />
          </Field>
          <div className="flex flex-wrap items-center gap-2">
            <Button size="sm" loading={gcal.busy} onClick={() => void connectGoogleCalendar(clientId)}>
              Connect Google Calendar
            </Button>
            <a
              href="https://console.cloud.google.com/apis/credentials"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-[13px] font-medium text-teal-700 underline underline-offset-[3px] hover:text-teal-900"
            >
              Google Cloud credentials
              <ExternalLink size={13} aria-hidden />
            </a>
          </div>
        </>
      )}
    </section>
  )
}
