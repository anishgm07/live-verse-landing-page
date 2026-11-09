import { cx } from '../lib/cx'
import { brand } from '../content'

// The app's own symbol: an open book in two leaves. Drawn with currentColor so
// it picks up the sage accent anywhere it is used.
export function LogoMark({ className }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={cx('depth relative grid size-8 shrink-0 place-items-center rounded-[11px] bg-surface-2', className)}
    >
      <svg viewBox="0 0 256 256" className="size-[62%] text-accent" fill="currentColor">
        <path d="M40 60c32-6 60 5 80 24v118c-22-21-48-29-80-23V60Z" />
        <path d="M136 84c20-19 48-30 80-24v119c-32-6-58 2-80 23V84Z" />
      </svg>
    </span>
  )
}

export function Logo({ className }: { className?: string }) {
  return (
    <a href="/" className={cx('inline-flex items-center gap-2.5 text-[15px] font-semibold tracking-tight text-fg', className)}>
      <LogoMark />
      {brand.name}
    </a>
  )
}
