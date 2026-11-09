import { motion } from 'motion/react'

import { LogoMark } from './Logo'
import { cx } from '../lib/cx'

// A code-drawn approximation of the two windows the app actually opens: the
// operator panel on the left, the projector output on the right. Kept as
// markup rather than a screenshot so it stays sharp and themeable.

const queue = [
  { ref: 'John 3:16', text: 'For God so loved the world…', active: true },
  { ref: 'Genesis 1:1', text: 'In the beginning God created…' },
  { ref: 'சங்கீதம் 37:4', text: 'உன் மனதின் விருப்பங்களை…', tamil: true },
]

const books = ['Genesis', 'Psalms', 'John', 'Romans']
const chapters = ['1', '2', '3', '4', '5']
const verses = ['14', '15', '16', '17', '18']

export function StageMock() {
  return (
    <div className="depth relative w-full overflow-hidden rounded-window bg-surface p-2.5 text-left shadow-glow sm:aspect-[16/9] sm:p-4">
      <div className="flex h-full flex-col gap-2.5 sm:grid sm:grid-cols-[1.5fr_1fr] sm:gap-4">
        {/* Operator panel */}
        <div className="flex min-w-0 flex-col gap-2 rounded-[12px] bg-bg/70 p-2.5 sm:gap-3 sm:p-3.5">
          <div className="flex items-center gap-2">
            <LogoMark className="size-5 rounded-[6px] sm:size-6 sm:rounded-[8px]" />
            <span className="text-[11px] font-semibold sm:text-[12px]">LiveVerse</span>
            <span className="inline-flex items-center gap-1 rounded-[6px] bg-accent/15 px-1.5 py-0.5 text-[9px] font-medium text-accent">
              <span className="round size-1 bg-accent" />
              LIVE
            </span>
            <div className="ml-auto flex items-center gap-1.5">
              <span className="hidden rounded-[7px] px-2 py-1 text-[10px] text-muted sm:inline">Clear</span>
              <span className="rounded-[7px] bg-accent px-2 py-1 text-[10px] font-medium text-[#1b231c]">Present</span>
            </div>
          </div>

          <div>
            <p className="text-[9px] uppercase tracking-[0.12em] text-faint">Scripture reference</p>
            <div className="depth relative mt-1 flex h-8 items-center rounded-[9px] bg-surface-2 px-2.5 sm:h-9">
              <span className="text-[12px] text-fg sm:text-[13px]">John 3:16</span>
              <motion.span
                aria-hidden
                className="ml-0.5 inline-block h-3.5 w-px bg-accent"
                animate={{ opacity: [1, 1, 0, 0] }}
                transition={{ duration: 1.2, repeat: Infinity, times: [0, 0.45, 0.5, 0.95] }}
              />
              <span className="ml-auto hidden items-center gap-1.5 sm:flex">
                <span className="rounded-[5px] bg-white/[0.06] px-1.5 py-0.5 text-[9px] text-faint">Enter</span>
              </span>
            </div>
          </div>

          <div className="flex min-h-0 flex-1 gap-2">
            {/* Queue */}
            <div className="flex min-w-0 flex-1 flex-col gap-1">
              <div className="flex items-baseline justify-between">
                <span className="text-[9px] uppercase tracking-[0.12em] text-faint">Queue</span>
                <span className="text-[9px] text-faint">3 ready</span>
              </div>
              {queue.map((item) => (
                <div
                  key={item.ref}
                  className={cx(
                    'relative flex items-center gap-1.5 rounded-[7px] py-1 pl-2 pr-1.5',
                    item.active ? 'bg-white/[0.06]' : 'bg-white/[0.015]',
                  )}
                >
                  {item.active && <span className="absolute inset-y-1 left-0 w-[2px] rounded-full bg-accent" />}
                  <div className="min-w-0">
                    <p className={cx('truncate text-[10px]', item.active ? 'text-fg' : 'text-muted', item.tamil && 'font-tamil')}>
                      {item.ref}
                    </p>
                    <p className={cx('truncate text-[8.5px] text-faint', item.tamil && 'font-tamil')}>{item.text}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Navigator */}
            <div className="hidden w-[46%] shrink-0 grid-cols-3 gap-1 sm:grid">
              <MiniColumn items={books} active="John" />
              <MiniColumn items={chapters} active="3" />
              <MiniColumn items={verses} active="16" />
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-line pt-1.5 text-[8.5px] text-faint">
            <span>Ready</span>
            <span>Viewing: John 3:16</span>
          </div>
        </div>

        {/* Projector output */}
        <div className="relative aspect-[3/2] overflow-hidden rounded-[12px] ring-1 ring-white/10 shadow-[0_18px_40px_-18px_rgb(0_0_0/0.9)] sm:aspect-auto">
          <div className="absolute inset-0 bg-[radial-gradient(120%_90%_at_25%_0%,#2f3a2c,#151a14_55%,#0a0c09)]" />
          <div aria-hidden className="absolute inset-0 shadow-[inset_0_0_50px_18px_rgb(0_0_0/0.55)]" />
          <div className="relative flex h-full flex-col justify-center gap-2 p-3 sm:gap-3 sm:p-5">
            <p className="text-[8px] font-medium uppercase tracking-[0.18em] text-accent sm:text-[9px]">John 3:16</p>
            <p className="text-balance text-[13px] font-medium leading-[1.35] text-white sm:text-[15px]">
              For God so loved the world, that he gave his only begotten Son.
            </p>
            <p className="font-tamil text-[10px] leading-relaxed text-accent-2 sm:text-[11px]">
              தேவன், தம்முடைய ஒரேபேறான குமாரனை விசுவாசிக்கிறவன் எவனோ அவன் கெட்டுப்போகாமல் நித்தியஜீவனை அடையும்படிக்கு, அவரைத் தந்தருளினார்.
            </p>
            <div className="mt-1 flex items-center justify-between text-[8px] text-white/45">
              <span className="inline-flex items-center gap-1 rounded-[4px] bg-white/10 px-1.5 py-0.5 text-[7.5px] font-medium text-white/80">
                <span className="round size-1 bg-accent" />
                LIVE
              </span>
              <span className="hidden sm:inline">Projector · 1920×1080</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function MiniColumn({ items, active }: { items: string[]; active: string }) {
  return (
    <div className="flex flex-col gap-0.5">
      {items.map((item) => (
        <span
          key={item}
          className={cx(
            'truncate rounded-[5px] px-1 py-0.5 text-[9px]',
            item === active ? 'bg-accent/15 text-accent' : 'text-muted',
          )}
        >
          {item}
        </span>
      ))}
    </div>
  )
}
