import { motion } from 'motion/react'
import { ArrowRight, CaretDown, CaretUp, Check } from '@phosphor-icons/react'
import type { ReactElement } from 'react'

import { Container } from '../components/Container'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { features } from '../content'
import { cx } from '../lib/cx'

const visuals: Record<string, () => ReactElement> = {
  lookup: LookupVisual,
  queue: QueueVisual,
  languages: LanguagesVisual,
  lower: LowerVisual,
  screens: ScreensVisual,
  stage: StageVisual,
  presets: PresetsVisual,
  highlights: HighlightsVisual,
  settings: SettingsVisual,
}

export function Features() {
  return (
    <section id="features" className="scroll-mt-24 py-24 sm:py-32">
      <Container>
        <SectionHeading eyebrow={features.eyebrow} title={features.title} description={features.description} />
        <div className="mt-14 grid grid-cols-1 gap-4 lg:grid-cols-3">
          {features.items.map((item, i) => {
            const Visual = visuals[item.key]
            return (
              <Reveal
                key={item.key}
                delay={(i % 3) * 0.08}
                id={item.key === 'languages' || item.key === 'presets' ? item.key : undefined}
                className={cx(
                  'scroll-mt-24',
                  item.span === 2 && 'lg:col-span-2',
                  item.span === 3 && 'lg:col-span-3',
                )}
              >
                <article
                  className="depth group relative flex h-full flex-col overflow-hidden rounded-card bg-surface shadow-glow transition-colors duration-300 hover:[--depth-edge:rgb(255_255_255/0.22)]"
                >
                  <div className="relative h-[232px] overflow-hidden">
                    <Visual />
                  </div>
                  {/* Minimum height so dividers line up across a row; below sm the copy takes the rows it needs. */}
                  <div className="relative min-h-[88px] border-t border-line px-6 pt-4">
                    <h3 className="text-[16px] font-semibold tracking-tight">{item.title}</h3>
                    <p className="mt-1 line-clamp-none text-[14px] leading-snug text-muted sm:line-clamp-2">{item.description}</p>
                  </div>
                </article>
              </Reveal>
            )
          })}
        </div>
      </Container>
    </section>
  )
}

function LookupVisual() {
  return (
    <div className="absolute inset-0 flex flex-col justify-center gap-3 p-6">
      <div className="depth relative flex h-12 items-center gap-2 rounded-[14px] bg-bg/60 px-4">
        <span className="text-[15px] text-fg">John 3:16</span>
        <motion.span
          aria-hidden
          className="h-4 w-px bg-accent"
          animate={{ opacity: [1, 1, 0, 0] }}
          transition={{ duration: 1.2, repeat: Infinity, times: [0, 0.45, 0.5, 0.95] }}
        />
        <span className="ml-auto rounded-[6px] bg-white/[0.06] px-1.5 py-0.5 text-[10px] text-faint">Enter</span>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {['john 3 16', 'Jn 3:16', '1 John 1:9', 'Genesis 1'].map((variant) => (
          <span key={variant} className="rounded-[6px] bg-white/[0.04] px-2 py-1 text-[11px] text-muted">
            {variant}
          </span>
        ))}
      </div>

      <motion.div
        className="depth relative rounded-[14px] bg-surface-2 p-4"
        initial={{ opacity: 0, y: 6 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.15, duration: 0.5 }}
      >
        <div className="flex items-center justify-between">
          <span className="text-[10px] uppercase tracking-[0.14em] text-accent">John 3:16</span>
          <span className="inline-flex items-center gap-1 text-[10px] text-faint">
            <span className="round size-1.5 bg-accent" />
            On screen
          </span>
        </div>
        <p className="mt-2 line-clamp-2 text-[13px] leading-snug text-fg">
          For God so loved the world, that he gave his only begotten Son, that whosoever believeth in him should not perish.
        </p>
      </motion.div>
    </div>
  )
}

const queueRows = [
  { ref: 'John 3:16', text: 'For God so loved the world…' },
  { ref: 'Romans 8:28', text: 'And we know that all things…' },
  { ref: 'சங்கீதம் 37:4', text: 'உன் மனதின் விருப்பங்களை…', tamil: true },
]

function QueueVisual() {
  return (
    <div className="absolute inset-0 flex flex-col gap-2 p-4 lg:p-5">
      <div className="flex items-baseline justify-between">
        <span className="text-[11px] uppercase tracking-[0.12em] text-faint">Queue</span>
        <span className="text-[10px] text-faint">3 slides</span>
      </div>

      <ul className="flex flex-col gap-1.5">
        {queueRows.map((row, i) => (
          <motion.li
            key={row.ref}
            initial={{ opacity: 0, x: -6 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1, duration: 0.45 }}
            className={cx(
              'depth relative flex items-center gap-2 rounded-[10px] py-1.5 pl-3 pr-2 lg:py-2',
              i === 0 ? 'bg-white/[0.06] [--depth-edge:rgb(255_255_255/0.18)]' : 'bg-white/[0.02]',
            )}
          >
            {i === 0 && <span className="absolute inset-y-2 left-0 w-[2px] rounded-full bg-accent" />}
            <div className="min-w-0 flex-1">
              <p className={cx('truncate text-[12px]', i === 0 ? 'text-fg' : 'text-muted', row.tamil && 'font-tamil')}>
                {row.ref}
              </p>
              <p className={cx('truncate text-[10px] text-faint', row.tamil && 'font-tamil')}>{row.text}</p>
            </div>
            <div className="flex flex-col text-faint">
              <CaretUp className="size-3" />
              <CaretDown className="size-3" />
            </div>
          </motion.li>
        ))}
      </ul>

      <p className="mt-auto flex items-center gap-1.5 text-[10px] text-faint">
        <ArrowRight className="size-3 text-accent" />
        Arrow keys step through it live
      </p>
    </div>
  )
}

function LanguagesVisual() {
  return (
    <div className="absolute inset-0 flex flex-col justify-center gap-2.5 p-4 lg:p-5">
      <div className="flex w-fit items-center gap-1 rounded-[9px] bg-bg/60 p-1 text-[10px]">
        <span className="rounded-[6px] bg-accent px-2 py-1 font-medium text-[#1b231c]">Unicode</span>
        <span className="rounded-[6px] px-2 py-1 text-muted">STMZH</span>
      </div>

      <div className="space-y-1">
        <p className="line-clamp-1 text-[11px] leading-snug text-muted">For God so loved the world…</p>
        <p className="line-clamp-1 font-tamil text-[13px] leading-relaxed text-accent-2">தேவன், தம்முடைய ஒரேபேறான குமாரனை…</p>
        <p lang="ja" className="line-clamp-1 text-[13px] leading-relaxed text-accent-3">神は、実に、そのひとり子を…</p>
      </div>

      <div className="flex flex-wrap items-center gap-1.5 text-[10px]">
        <span className="rounded-[6px] bg-white/[0.05] px-2 py-1 text-muted">3 Bibles bundled</span>
        <span className="inline-flex items-center gap-1 text-accent-3">
          <Check className="size-3" />
          Nothing to install
        </span>
      </div>
    </div>
  )
}

function LowerVisual() {
  return (
    <div className="absolute inset-0 p-4 lg:p-5">
      <div className="depth relative h-full overflow-hidden rounded-[14px] bg-[radial-gradient(120%_100%_at_30%_0%,#33402f,#161a14_60%,#0b0d0a)]">
        <div aria-hidden className="absolute inset-0 shadow-[inset_0_0_60px_24px_rgb(0_0_0/0.5)]" />
        <span className="absolute left-3 top-3 rounded-[6px] bg-black/40 px-2 py-1 text-[9px] text-white/70">
          Main · Projector
        </span>

        <div className="relative flex h-full flex-col justify-center px-5 pb-14">
          <p className="text-[9px] uppercase tracking-[0.16em] text-accent">Romans 8:28</p>
          <p className="mt-2 max-w-[80%] text-[15px] font-medium leading-tight text-white [text-shadow:0_1px_2px_rgb(0_0_0/0.9),0_0_6px_rgb(0_0_0/0.6)]">
            And we know that all things work together for good.
          </p>
        </div>

        <div className="absolute inset-x-4 bottom-4 flex items-center gap-3 rounded-[10px] bg-black/65 px-3 py-2 backdrop-blur">
          <span className="shrink-0 rounded-[5px] bg-accent/20 px-1.5 py-0.5 text-[9px] font-medium text-accent">Lower</span>
          <div className="min-w-0 flex-1">
            <p className="text-[9px] uppercase tracking-[0.14em] text-white/45">Stream</p>
            <p className="truncate font-tamil text-[12px] leading-snug text-white/90">அன்பிற்குரியவர்களுக்கு எல்லாம் நன்மையாக…</p>
          </div>
          <span className="shrink-0 rounded-[5px] bg-white/[0.08] px-1.5 py-0.5 text-[9px] text-white/55">Match main: off</span>
        </div>
      </div>
    </div>
  )
}

const screenTiles = [
  { id: '1', label: 'Projector', size: '1920 × 1080', role: 'Main' },
  { id: '2', label: 'Stream PC', size: '1920 × 1080', role: 'Lower' },
]

function ScreensVisual() {
  return (
    <div className="absolute inset-0 flex flex-col justify-center gap-3 p-4 lg:p-5">
      <div className="flex items-center justify-between text-[10px]">
        <span className="uppercase tracking-[0.12em] text-faint">Display map</span>
        <span className="depth relative rounded-[7px] px-2 py-1 text-muted">Identify Monitors</span>
      </div>

      <div className="mx-auto grid w-full max-w-[320px] grid-cols-2 gap-2.5">
        {screenTiles.map((tile, i) => (
          <motion.div
            key={tile.id}
            initial={{ opacity: 0, y: 6 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1, duration: 0.45 }}
            className="depth relative rounded-[12px] bg-white/[0.03] p-2.5 [--depth-edge:rgb(255_255_255/0.16)]"
          >
            <div className="flex items-center justify-between">
              <span className="truncate text-[10px] text-faint">Screen {tile.id}</span>
              <span
                className={cx(
                  'shrink-0 rounded-[5px] px-1.5 py-0.5 text-[9px] font-medium',
                  tile.role === 'Main' ? 'bg-accent/20 text-accent' : 'bg-white/[0.06] text-accent-2',
                )}
              >
                {tile.role}
              </span>
            </div>
            <div className="mt-2 aspect-[16/9] rounded-[7px] bg-[radial-gradient(120%_100%_at_30%_0%,#33402f,#101410_65%)] shadow-[inset_0_0_20px_6px_rgb(0_0_0/0.45)]" />
            <div className="mt-2 flex items-center justify-between text-[9px] text-faint">
              <span className="truncate">{tile.label}</span>
              <span className="shrink-0 tabular-nums">{tile.size}</span>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}

function StageVisual() {
  return (
    <div className="absolute inset-0 p-5">
      <div className="depth relative h-full overflow-hidden rounded-[14px] bg-[radial-gradient(120%_100%_at_30%_0%,#33402f,#161a14_60%,#0b0d0a)]">
        <div aria-hidden className="absolute inset-0 shadow-[inset_0_0_60px_24px_rgb(0_0_0/0.5)]" />
        <div className="relative flex h-full flex-col justify-center px-5">
          <p className="text-[9px] uppercase tracking-[0.16em] text-accent">Romans 8:28</p>
          <p className="mt-2 max-w-[80%] text-[15px] font-medium leading-tight text-white [text-shadow:0_1px_2px_rgb(0_0_0/0.9),0_0_6px_rgb(0_0_0/0.6)]">
            And we know that all things work together for good.
          </p>
        </div>
        <span className="absolute right-3 top-3 rounded-[6px] bg-black/40 px-2 py-1 text-[9px] text-white/70">
          Transparent → OBS
        </span>
      </div>

      <div className="depth absolute bottom-9 left-9 right-9 flex items-center gap-4 rounded-[10px] bg-surface/90 px-3 py-2 backdrop-blur">
        <MiniSlider label="Blur" value={18} max={40} unit="px" />
        <MiniSlider label="Dim" value={40} max={100} unit="%" />
        <MiniSlider label="Vignette" value={60} max={100} unit="%" />
      </div>
    </div>
  )
}

function MiniSlider({ label, value, max, unit }: { label: string; value: number; max: number; unit: string }) {
  return (
    <div className="min-w-0 flex-1">
      <div className="flex items-baseline justify-between text-[9px] text-faint">
        <span>{label}</span>
        <span className="tabular-nums">
          {value}
          {unit}
        </span>
      </div>
      <div className="mt-1 h-1 rounded-full bg-white/[0.08]">
        <div className="h-full rounded-full bg-accent" style={{ width: `${(value / max) * 100}%` }} />
      </div>
    </div>
  )
}

const highlightLines = [
  {
    n: 15,
    before: 'That whosoever believeth in him should not perish, but have ',
    marked: 'eternal life',
    after: '.',
    style: 'underline' as const,
  },
  {
    n: 16,
    before: 'For God so loved the ',
    marked: 'world',
    after: ', that he gave his only begotten Son…',
    style: 'marker' as const,
  },
]

function HighlightsVisual() {
  return (
    <div className="absolute inset-0 flex flex-col justify-center gap-3 p-4 lg:p-5">
      <div className="flex items-center justify-between text-[10px]">
        <span className="uppercase tracking-[0.12em] text-faint">John 3</span>
        <span className="depth relative inline-flex items-center gap-1.5 rounded-[7px] px-2 py-1 text-accent">
          <span className="round size-1.5 bg-accent" />
          Highlight brush on
        </span>
      </div>

      <div className="depth relative flex flex-col gap-2 rounded-[12px] bg-white/[0.02] p-3">
        {highlightLines.map((line) => (
          <div key={line.n} className="flex items-start gap-2">
            <span className="w-3 shrink-0 pt-0.5 text-[10px] tabular-nums text-faint">{line.n}</span>
            <p className="text-[12px] leading-snug text-muted">
              {line.before}
              <span
                className={
                  line.style === 'marker'
                    ? 'rounded-[3px] bg-accent/30 px-0.5 text-fg'
                    : 'text-fg underline decoration-accent decoration-2 underline-offset-[3px]'
                }
              >
                {line.marked}
              </span>
              {line.after}
            </p>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap items-center gap-1.5 text-[10px]">
        {['Marker', 'Underline', 'Soft block', 'Text colour'].map((style, i) => (
          <span
            key={style}
            className={cx(
              'rounded-[6px] px-2 py-1',
              i === 0 ? 'bg-accent/20 text-accent' : 'bg-white/[0.04] text-muted',
            )}
          >
            {style}
          </span>
        ))}
        <span className="ml-auto inline-flex items-center gap-1.5 text-faint">
          <span className="round size-2.5 bg-accent" />
          #B5CEA5
        </span>
      </div>
    </div>
  )
}

const presetCards = [
  { name: 'Reference first', meta: 'English · Main', active: true },
  { name: 'Poppins + Tamil', meta: 'Bilingual · Main', active: false },
]

function PresetsVisual() {
  return (
    <div className="absolute inset-0 flex flex-col justify-center gap-2.5 p-4 lg:p-5">
      <div className="flex items-center justify-between text-[10px]">
        <span className="uppercase tracking-[0.12em] text-faint">Presets</span>
        <span className="rounded-[6px] bg-white/[0.04] px-1.5 py-0.5 text-muted">24 looks · Main</span>
      </div>

      <div className="flex min-h-0 flex-1 gap-2">
        {presetCards.map((preset) => (
          <div
            key={preset.name}
            className={cx(
              'depth relative flex min-w-0 flex-1 flex-col rounded-[10px] p-1.5',
              preset.active ? 'bg-white/[0.06] [--depth-edge:rgb(181_206_165/0.45)]' : 'bg-white/[0.02]',
            )}
          >
            <div className="relative flex min-h-0 flex-1 flex-col justify-center overflow-hidden rounded-[7px] bg-[radial-gradient(120%_100%_at_30%_0%,#33402f,#101410_65%)] px-2 py-1.5 shadow-[inset_0_0_20px_6px_rgb(0_0_0/0.45)]">
              <p className="text-[7px] uppercase tracking-[0.14em] text-accent">Psalm 23:1</p>
              <p className="mt-0.5 line-clamp-2 text-[8px] leading-snug text-white/90">The Lord is my shepherd; I shall not want.</p>
            </div>
            <p className="mt-1 truncate text-[9px] text-fg">{preset.name}</p>
            <p className="truncate text-[8px] text-faint">{preset.meta}</p>
          </div>
        ))}
      </div>

      <div className="flex items-center gap-1.5 text-[10px]">
        <span className="rounded-[6px] bg-accent px-2 py-1 font-medium text-[#1b231c]">Apply</span>
        <span className="rounded-[6px] bg-white/[0.05] px-2 py-1 text-muted">Save</span>
        <span className="ml-auto inline-flex items-center gap-1 text-faint">
          <Check className="size-2.5 text-accent" />
          Undo
        </span>
      </div>
    </div>
  )
}

const settingRows: { label: string; value: string; choices?: string[]; toggle?: boolean }[] = [
  { label: 'Theme', value: 'System', choices: ['Dark', 'Light', 'System'] },
  { label: 'Interface language', value: 'English', choices: ['English', 'தமிழ்', '日本語'] },
  { label: 'Auto present', value: 'On', toggle: true },
  { label: 'Transition', value: 'Fade', choices: ['Cut', 'Fade'] },
  { label: 'Tamil encoding', value: 'Unicode', choices: ['Unicode', 'STMZH'] },
]

function SettingsVisual() {
  return (
    <div className="absolute inset-0 flex flex-col justify-center p-4 lg:p-5">
      <div className="mx-auto flex w-full max-w-[560px] flex-col gap-2">
      <div className="flex items-center justify-between text-[10px]">
        <span className="uppercase tracking-[0.12em] text-faint">Settings</span>
        <span className="text-[9px] text-faint">Saved automatically</span>
      </div>

      <div className="flex flex-col gap-1">
        {settingRows.map((row, i) => (
          <motion.div
            key={row.label}
            initial={{ opacity: 0, y: 4 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.06, duration: 0.4 }}
            className="depth relative flex h-7 items-center gap-2 rounded-[9px] bg-white/[0.03] px-2.5 text-[9px]"
          >
            <span className="shrink-0 text-muted">{row.label}</span>
            {row.toggle ? (
              <span className="ml-auto flex items-center gap-1.5 text-faint">
                {row.value}
                <span className="relative h-3.5 w-6 rounded-full bg-accent/30">
                  <span className="absolute right-0.5 top-0.5 size-2.5 rounded-full bg-accent" />
                </span>
              </span>
            ) : (
              <span className="ml-auto flex items-center gap-0.5 text-faint">
                {row.choices?.map((choice) => (
                  <span
                    key={choice}
                    className={cx(
                      'rounded-[4px] px-1 py-0.5',
                      choice === row.value ? 'bg-accent/20 text-accent' : undefined,
                    )}
                  >
                    {choice}
                  </span>
                ))}
              </span>
            )}
          </motion.div>
        ))}
      </div>

      <p className="text-[9px] text-faint">Noto Sans Tamil · 112% · 1.00×</p>
      </div>
    </div>
  )
}
