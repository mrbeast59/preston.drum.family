import { CalendarDays, CalendarRange, ChartColumn, Columns3, Eraser, MoreHorizontal, Palette, Printer, RotateCcw, Settings2, Shapes } from 'lucide-react'
import { useRef, useState, type ReactElement } from 'react'

import { Segmented } from '../components/Field'
import { IconButton } from '../components/IconButton'
import { Logo } from '../components/Logo'
import { Menu } from '../components/Menu'
import { copy } from '../data'
import { cx } from '../lib/cx'
import { Link, navigate } from '../lib/router'

export type PlannerView = 'days' | 'week' | 'month'
export const viewPaths: Record<PlannerView, string> = { days: '/', week: '/week', month: '/month' }
const viewLabels: Record<PlannerView, string> = { days: 'Days', week: 'Week', month: 'Month' }
const viewIcons: Record<PlannerView, ReactElement> = { days: <Columns3 aria-hidden />, week: <CalendarRange aria-hidden />, month: <CalendarDays aria-hidden /> }

/** Days / Week / Month. Lives in the header on wide screens, under the hero on phones. */
export function ViewSwitcher({ view, name, anchor }: { view: PlannerView; name: string; anchor?: string | null }) {
  return (
    <Segmented
      name={name}
      tone="glass"
      size="sm"
      value={view}
      options={['days', 'week', 'month'] as PlannerView[]}
      onChange={(v) => navigate(viewPaths[v] + (anchor ? `?d=${anchor}` : ''))}
      format={(v) => (
        <>
          {viewIcons[v]}
          {viewLabels[v]}
        </>
      )}
    />
  )
}

function NavLink({ href, active, icon, children }: { href: string; active: boolean; icon: ReactElement; children: string }) {
  return (
    <Link
      href={href}
      aria-current={active ? 'page' : undefined}
      aria-label={children}
      className={cx(
        'inline-flex h-9 items-center gap-1.5 rounded-full px-3 text-[14px] font-medium transition-colors max-sm:size-10 max-sm:justify-center max-sm:px-0 [&_svg]:size-4',
        active ? 'bg-white/18 text-white shadow-[inset_0_0_0_1px_rgb(255_255_255/0.2)]' : 'text-white/88 hover:bg-white/12 hover:text-white',
      )}
    >
      {icon}
      <span className="max-sm:sr-only">{children}</span>
    </Link>
  )
}

export function AppHeader({
  path,
  view,
  anchor,
  empty,
  onSettings,
  onFresh,
  onSample,
}: {
  path: string
  view: PlannerView | null
  anchor: string | null
  empty: boolean
  onSettings: () => void
  onFresh: () => void
  onSample: () => void
}) {
  const more = useRef<HTMLButtonElement>(null)
  const [open, setOpen] = useState(false)
  return (
    <header className="no-print relative z-20 flex h-[62px] shrink-0 items-center justify-between gap-3 px-[clamp(16px,2.8vw,40px)]">
      <Logo label={copy.brand} />
      <nav aria-label="Main" className="flex items-center gap-1 sm:gap-1.5">
        {view && (
          <div className="mr-1.5 hidden md:block">
            <ViewSwitcher view={view} name="Planner view" anchor={anchor} />
          </div>
        )}
        <NavLink href="/stats" active={path === '/stats'} icon={<ChartColumn aria-hidden />}>
          Progress
        </NavLink>
        <NavLink href="/subjects" active={path === '/subjects'} icon={<Shapes aria-hidden />}>
          Subjects
        </NavLink>
        <IconButton ref={more} tone="dark" label="More" aria-haspopup="menu" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
          <MoreHorizontal />
        </IconButton>
        <Menu
          label="More"
          anchor={more.current}
          open={open}
          onClose={() => setOpen(false)}
          items={[
            { label: 'Daily limit & timer…', icon: <Settings2 />, onSelect: onSettings },
            { label: 'Print this week', icon: <Printer />, onSelect: () => navigate(`/print${anchor ? `?d=${anchor}` : ''}`) },
            { label: 'Style guide', icon: <Palette />, onSelect: () => navigate('/styleguide') },
            { type: 'separator' },
            empty
              ? { label: 'Load the sample plan', icon: <RotateCcw />, onSelect: onSample }
              : { label: 'Start fresh', icon: <Eraser />, danger: true, onSelect: onFresh },
          ]}
        />
      </nav>
    </header>
  )
}
